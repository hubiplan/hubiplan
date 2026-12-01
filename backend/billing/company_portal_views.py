"""Views für den Firmenzugang (Fachlogik: ``company_portal.py``)."""

from __future__ import annotations

import hashlib

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from drf_spectacular.types import OpenApiTypes
from drf_spectacular.utils import extend_schema
from rest_framework import serializers, status
from rest_framework.response import Response
from rest_framework.views import APIView

from audit.log import diff, record, snapshot
from core.i18n import language_of_org
from core.ratelimit import too_many
from core.tenancy import tenant_context
from members.households import end_member
from members.models import HouseholdMember, today
from organizations.addresses import base_url
from outbox import mail

from . import company_portal
from .company_portal import (
    DAY,
    INVITE_DAYS,
    REPORTS_PER_CLUB,
    EmployeeEnd,
    EmployeeReport,
    _access,
    _notify_end,
    _rows,
    company_households,
    invite_token,
)


@extend_schema(responses={200: OpenApiTypes.OBJECT})
class CompanyView(APIView):
    """Firmen, für die die eigene Organisation zahlt, mit ihren Mitarbeitern."""

    def get(self, request, access_id: int):
        access = _access(request, access_id)
        club = access.organization
        with tenant_context(club.pk, request.user.pk):
            from admission.models import ApplicationForm

            form = ApplicationForm.objects.filter(organization=club).first()
            return Response(
                {
                    "can_report": bool(form and form.enabled),
                    "companies": [
                        {"id": h.pk, "name": h.name, "members": _rows(h)}
                        for h in company_households(access).order_by("pk")
                    ],
                }
            )


class CompanyReportView(APIView):
    """Neuen Mitarbeiter melden: Mail mit Link zum Online-Antrag."""

    @extend_schema(request=EmployeeReport, responses={201: OpenApiTypes.OBJECT})
    def post(self, request, access_id: int, pk: int):
        access = _access(request, access_id, represent=True)
        club = access.organization
        ser = EmployeeReport(data=request.data)
        ser.is_valid(raise_exception=True)
        v = ser.validated_data
        with tenant_context(club.pk, request.user.pk):
            from admission.models import ApplicationForm

            household = get_object_or_404(company_households(access), pk=pk)
            form = ApplicationForm.objects.filter(organization=club).first()
            if form is None or not form.enabled:
                raise serializers.ValidationError(
                    {
                        "detail": gettext(
                            "Der Verein hat keinen Online-Antrag eingeschaltet. Bitte meldet "
                            "Mitarbeiter direkt beim Verein."
                        )
                    }
                )
            # Mengengrenzen: Sonst ließe sich über die Meldung im Namen des Vereins beliebig
            # viel Post an fremde Adressen schicken (Gesamtaudit 13.11. S-01)
            address = hashlib.sha256(v["email"].encode()).hexdigest()[:32]
            if too_many(f"firma-meldung:mail:{club.pk}:{address}", 1, DAY):
                raise serializers.ValidationError(
                    {
                        "email": gettext(
                            "An diese Adresse ging heute schon eine Meldung. Bitte morgen erneut."
                        )
                    }
                )
            if too_many(
                f"firma-meldung:firma:{household.pk}", company_portal.REPORTS_PER_COMPANY, DAY
            ) or too_many(f"firma-meldung:verein:{club.pk}", REPORTS_PER_CLUB, DAY):
                raise serializers.ValidationError(
                    {
                        "detail": gettext(
                            "Heute wurden schon sehr viele Mitarbeiter gemeldet. Bitte morgen "
                            "erneut oder direkt beim Verein melden."
                        )
                    }
                )
            token = invite_token(household, v["email"], v["first_name"], v["last_name"])
            from urllib.parse import quote

            url = f"{base_url(club)}/mitglied-werden/{form.public_key}?firma={quote(token)}"
            with language_of_org(club):
                subject = gettext("Mitgliedsantrag bei {club}").format(club=club.name)
                body = gettext(
                    "Guten Tag {first_name} {last_name},\n\n"
                    "{company} hat Sie bei {club} als Mitglied angemeldet und zahlt Ihren "
                    "Mitgliedsbeitrag. Bitte ergänzen Sie Ihre Angaben im Online-Antrag und "
                    "bestätigen Sie ihn per Mail:\n\n{url}\n\n"
                    "Der Link gilt {days} Tage. Möchten Sie nicht Mitglied werden, müssen Sie "
                    "nichts tun.\n\nViele Grüße\n{club}\n"
                ).format(
                    first_name=v["first_name"],
                    last_name=v["last_name"],
                    company=household.name,
                    club=club.name,
                    url=url,
                    days=INVITE_DAYS,
                )
            mail.send(v["email"], subject, body, organization=club, kind="company_report")
            record(
                club,
                request.user,
                "update",
                household,
                {"Mitarbeiter gemeldet": [None, f"{v['first_name']} {v['last_name']}"]},
            )
        return Response({"status": "sent"}, status=status.HTTP_201_CREATED)


class CompanyEndView(APIView):
    """Firma zahlt ab einem Datum nicht mehr für einen Mitarbeiter (kein Austritt)."""

    @extend_schema(request=EmployeeEnd, responses={200: OpenApiTypes.OBJECT})
    @transaction.atomic
    def post(self, request, access_id: int, pk: int, link_id: int):
        access = _access(request, access_id, represent=True)
        club = access.organization
        ser = EmployeeEnd(data=request.data)
        ser.is_valid(raise_exception=True)
        until = ser.validated_data["valid_until"]
        if until < today():
            raise serializers.ValidationError(
                {"valid_until": gettext("Das Datum liegt in der Vergangenheit.")}
            )
        with tenant_context(club.pk, request.user.pk):
            household = get_object_or_404(company_households(access), pk=pk)
            link = get_object_or_404(
                HouseholdMember.objects.select_related("membership__person"),
                household=household,
                pk=link_id,
                valid_until__isnull=True,
            )
            before = snapshot(link)
            end_member(link, until)
            record(
                club,
                request.user,
                "update",
                link,
                diff(before, snapshot(link)),
                person=link.membership.person,
            )
            transaction.on_commit(lambda: _notify_end(club, household, link, until))
            return Response({"members": _rows(household)})
