"""Views für den Firmenzugang (Fachlogik: ``company_portal.py``)."""

from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from drf_spectacular.types import OpenApiTypes
from drf_spectacular.utils import extend_schema
from rest_framework import serializers, status
from rest_framework.response import Response
from rest_framework.views import APIView

from audit.log import diff, record, snapshot
from core.tenancy import tenant_context
from members.households import end_member
from members.models import HouseholdMember, today

from . import company_portal
from .company_portal import (
    EmployeeEnd,
    EmployeeReport,
    _access,
    _notify_end,
    _rows,
    company_households,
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
            household = get_object_or_404(company_households(access), pk=pk)
            company_portal.report_employee(club, request.user, household, v)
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
