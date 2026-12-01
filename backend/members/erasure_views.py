"""Verlauf, Auskunft und Löschen der Daten eines Mitglieds."""

from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework.response import Response
from rest_framework.views import APIView

from access.catalog import (
    EXPORT_FULL,
    MEMBERS_EDIT,
)
from accounts import step_up
from audit.log import record
from audit.models import AuditEntry

from .models import (
    Membership,
    today,
)
from .serializers import (
    member_detail,
)
from .views import (
    _ClubMixin,
)


class MemberHistoryView(_ClubMixin, APIView):
    """Reiter „Verlauf“: Änderungen an dieser Person in diesem Verein."""

    def get(self, request, org_id: int, pk: int):
        membership = get_object_or_404(Membership, organization=self.org, pk=pk)
        entries = AuditEntry.objects.filter(organization=self.org, person_id=membership.person_id)[
            :100
        ]
        from access.views import AuditEntrySerializer, change_set_map

        entries = list(entries)
        context = {"org": self.org, "change_sets": change_set_map(entries)}
        return Response(AuditEntrySerializer(entries, many=True, context=context).data)


class MemberDisclosureView(_ClubMixin, APIView):
    """Auskunft für dieses Mitglied als ZIP (Art. 15 DSGVO, Fachfrage 7 vom 31.10.b)."""

    read_permission = EXPORT_FULL

    def get(self, request, org_id: int, pk: int):
        from django.http import HttpResponse

        from .auskunft import build

        membership = get_object_or_404(
            Membership.objects.select_related("person"), organization=self.org, pk=pk
        )
        content = build(membership, self.org)
        record(
            self.org,
            request.user,
            "view",
            membership,
            {"Auskunft": [None, "als ZIP erstellt"]},
            person=membership.person,
        )
        name = f"auskunft-{membership.pk}-{timezone.localdate():%Y-%m-%d}.zip"
        response = HttpResponse(content, content_type="application/zip")
        response["Content-Disposition"] = f'attachment; filename="{name}"'
        return response


class MemberHistoryErasureView(_ClubMixin, APIView):
    """Auf Wunsch des ehemaligen Mitglieds auch den Namen aus Chronik, Würden, Ehrungen und
    Wettbewerben entfernen (Fachfrage FQ12). Nur nach dem Löschen der Mitgliedsdaten."""

    write_permission = MEMBERS_EDIT

    @transaction.atomic
    def post(self, request, org_id: int, pk: int):
        step_up.require(request)
        from rest_framework.exceptions import ValidationError

        from .workflows import erase_history

        membership = get_object_or_404(
            Membership.objects.select_related("person", "organization").select_for_update(),
            organization=self.org,
            pk=pk,
        )
        if membership.purged_at is None:
            raise ValidationError(
                {
                    "detail": gettext(
                        "Erst die Daten des ehemaligen Mitglieds löschen, dann den Namen aus "
                        "der Chronik."
                    )
                }
            )
        counts = erase_history(membership)
        record(
            self.org,
            request.user,
            "update",
            membership,
            {"Chronik und Ehrungen": [None, "Name auf Wunsch entfernt"]},
            person=membership.person,
        )
        membership.refresh_from_db()
        return Response({**member_detail(membership, self.org), "erased": counts})


class MemberErasureView(_ClubMixin, APIView):
    """Löschung auf Verlangen eines ehemaligen Mitglieds vor Ablauf der Löschfrist.

    Wie nach der Frist: nur Name, Geburtsjahr und Zeiträume bleiben; Rechnungen und
    Buchungen bleiben wegen der Aufbewahrungspflicht. Steht danach auf der Löschliste."""

    write_permission = MEMBERS_EDIT

    @transaction.atomic
    def post(self, request, org_id: int, pk: int):
        step_up.require(request)
        from rest_framework.exceptions import ValidationError

        from .workflows import purge_due_date, purge_membership

        membership = get_object_or_404(
            Membership.objects.select_related("person", "organization").select_for_update(),
            organization=self.org,
            pk=pk,
        )
        last = membership.periods.order_by("-exit_date").first()
        if (
            purge_due_date(membership) is None
            or last is None
            or last.exit_date is None
            or last.exit_date > today()
        ):
            raise ValidationError(
                {
                    "detail": gettext(
                        "Löschen geht nur bei ehemaligen Mitgliedern nach dem Austritt."
                    )
                }
            )
        purge_membership(membership, after_deadline=True)
        # Nach dem Löschen protokollieren (das Löschen leert ältere Einträge zur Person)
        record(
            self.org,
            request.user,
            "delete",
            membership,
            {"Daten": [None, "auf Verlangen gelöscht"]},
            person=membership.person,
        )
        membership.refresh_from_db()
        return Response(member_detail(membership, self.org))
