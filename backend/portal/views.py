"""API für Zugänge: Mitgliederbereich, Abteilungsbereich, Anmeldelinks.

Drei Bereiche:

- ``/api/orgs/<id>/…``: der Vereinsvorstand richtet Zugänge ein und bearbeitet
  Datenänderungen.
- ``/api/depts/<id>/…``: Abteilungsrollen arbeiten mit den Mitgliedern ihrer
  Abteilung. Die Datenbank arbeitet dabei im Kontext des Vereins (RLS); die
  Anwendung begrenzt zusätzlich auf die Abteilung.
- ``/api/portal/…``: das Mitglied sieht seine eigenen Daten.
"""

from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext, gettext_noop
from rest_framework import serializers, status
from rest_framework.response import Response
from rest_framework.views import APIView

from access.catalog import (
    LOGINS_EDIT,
    LOGINS_VIEW,
)
from audit.log import record
from memberaccess.models import PortalAccess
from members.models import (
    Membership,
)
from members.serializers import MemberUpdateSerializer
from members.update import update_member
from members.views import _ClubMixin
from organizations.terms import fill

from . import cancellation, services
from .changes import current_values
from .models import CancellationRequest, ChangeRequest

# --- Vereinsseite: Zugänge und Datenänderungen ---


class MemberAccessView(_ClubMixin, APIView):
    """Zugang eines Mitglieds: ansehen, einrichten/Link senden, entfernen."""

    # Bereich „Zugänge der Mitglieder“ (früher: Mitglieder lesen bzw. bearbeiten)
    read_permission = LOGINS_VIEW
    write_permission = LOGINS_EDIT

    def get_membership(self) -> Membership:
        return get_object_or_404(
            Membership.objects.select_related("person"), organization=self.org, pk=self.kwargs["pk"]
        )

    def get_contact(self, membership):
        """Ansprechpartner (``?ansprechpartner=<id>``): Zugang für ihn statt für das Mitglied
        (Organisationsmitglieder, J5)."""
        from members.models import ContactPerson

        raw = self.request.query_params.get("ansprechpartner") or self.request.data.get("contact")
        if not raw:
            return None
        try:
            pk = int(raw)
        except (TypeError, ValueError):
            raise serializers.ValidationError({"contact": "?"}) from None
        return get_object_or_404(
            ContactPerson.objects.select_related("person"), membership=membership, pk=pk
        )

    def current(self, membership, contact):
        return (
            PortalAccess.objects.filter(membership=membership, contact_person=contact)
            .select_related("user")
            .first()
        )

    def get(self, request, org_id: int, pk: int):
        membership = self.get_membership()
        access = self.current(membership, self.get_contact(membership))
        return Response(
            {
                "access": services.access_info(access),
                "portal_enabled": self.org.member_portal_enabled,
                "department_access_enabled": self.org.department_access_enabled,
            }
        )

    @transaction.atomic
    def post(self, request, org_id: int, pk: int):
        membership = self.get_membership()
        if not (self.org.member_portal_enabled or self.org.department_access_enabled):
            raise serializers.ValidationError(
                fill(
                    "Bitte zuerst unter Einstellungen → Organisation den Mitgliederbereich "
                    "oder den Zugang für {pl} freischalten.",
                    self.org,
                )
            )
        contact = self.get_contact(membership)
        before = self.current(membership, contact)
        old_email = before.user.email if before else None
        transfer = bool(request.data.get("transfer"))
        access = services.ensure_access(
            self.org, membership, request.user, transfer=transfer, contact=contact
        )
        kind = services.send_access_mail(self.org, access, request.user)
        if old_email and old_email != access.user.email:
            record(
                self.org,
                request.user,
                "update",
                membership,
                {"Zugang übertragen": [old_email, access.user.email]},
                person=membership.person,
            )
        record(
            self.org,
            request.user,
            "update",
            membership,
            {
                "Zugang": [
                    None,
                    f"{'Anmeldelink' if kind == 'link' else 'Passwort-Link'} an "
                    f"{access.user.email} gesendet",
                ]
            },
            person=membership.person,
        )
        return Response({"access": services.access_info(access), "sent": kind})

    def delete(self, request, org_id: int, pk: int):
        membership = self.get_membership()
        contact = self.get_contact(membership)
        access = self.current(membership, contact)
        services.remove_member_access(self.org, request.user, membership, contact, access)
        return Response(status=status.HTTP_204_NO_CONTENT)


def change_request_data(cr: ChangeRequest) -> dict:
    person = cr.membership.person
    return {
        "id": cr.pk,
        "member_id": cr.membership_id,
        "member_name": f"{person.first_name} {person.last_name}",
        "data": cr.data,
        "previous": cr.previous,
        "message": cr.message,
        "status": cr.status,
        "status_label": cr.get_status_display(),
        "response": cr.response,
        "created_at": cr.created_at,
        "decided_at": cr.decided_at,
    }


class ChangeRequestListView(_ClubMixin, APIView):
    def get(self, request, org_id: int):
        qs = ChangeRequest.objects.filter(organization=self.org).select_related(
            "membership__person"
        )
        wanted = request.query_params.get("status", "pending")
        if wanted != "alle":
            qs = qs.filter(status=wanted)
        return Response([change_request_data(cr) for cr in qs[:200]])


class DecisionSerializer(serializers.Serializer):
    accept = serializers.BooleanField()
    response = serializers.CharField(max_length=500, required=False, allow_blank=True)
    # Felder, die seit der Meldung im Verein geändert wurden, trotzdem überschreiben
    overwrite = serializers.BooleanField(required=False, default=False)


FIELD_LABELS = {
    "last_name": "Nachname",
    "first_name": "Vorname",
    "birth_date": "Geburtsdatum",
    "gender": "Geschlecht",
    "title": "Titel",
    "email": "E-Mail",
    "phone": "Telefon",
    "mobile": "Mobil",
    "street": "Straße",
    "postal_code": "PLZ",
    "city": "Ort",
    "country": "Land",
}


def conflicts(club, cr: ChangeRequest) -> list[str]:
    """Felder der Meldung, die der Verein inzwischen anders geändert hat."""
    now = current_values(club, cr.membership)
    return [
        key
        for key, wanted in (cr.data or {}).items()
        if key in (cr.previous or {})
        and (now.get(key) or "") != (cr.previous.get(key) or "")
        and (now.get(key) or "") != (wanted or "")
    ]


def _sync_login_email(cr: ChangeRequest) -> None:
    """Neue E-Mail aus einer angenommenen Meldung auch als Anmelde-E-Mail anbieten.

    Die Freigabe des Vereins ändert das Konto nicht selbst: Das Mitglied bekommt
    einen Bestätigungslink an die neue Adresse, wie beim Ändern im eigenen Konto;
    erst danach gilt sie, und alte Anmeldelinks werden ungültig (Audit ID-N01)."""
    from accounts.models import User
    from accounts.self_service import request_email_change

    new = (cr.data or {}).get("email")
    if not new:
        return
    access = (
        PortalAccess.objects.filter(membership=cr.membership, contact_person__isnull=True)
        .select_related("user")
        .first()
    )
    # Nur für das Konto, das die Meldung geschickt hat (Zugang inzwischen neu vergeben?)
    if access is None or access.user_id != cr.user_id:
        return
    if access.user.email.lower() == new.lower():
        return
    if User.objects.filter(email__iexact=new).exclude(pk=access.user_id).exists():
        return
    # Die Meldung braucht weder Passwort noch zweiten Faktor (auch per App-Gerät); die
    # bisherige Adresse bestätigt deshalb mit (Sicherheitsprüfung 29.11.2026, H-02).
    request_email_change(
        access.user,
        User.objects.normalize_email(new).lower(),
        org_name=cr.membership.organization.name,
        confirm_old=True,
    )


class ChangeRequestDecisionView(_ClubMixin, APIView):
    @transaction.atomic
    def post(self, request, org_id: int, pk: int):
        cr = get_object_or_404(
            ChangeRequest.objects.select_related("membership__person").select_for_update(
                of=("self",)
            ),
            organization=self.org,
            pk=pk,
        )
        if cr.status != ChangeRequest.Status.PENDING:
            raise serializers.ValidationError(gettext("Diese Meldung ist schon bearbeitet."))
        data = DecisionSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        if data.validated_data["accept"]:
            changed = conflicts(self.org, cr)
            if changed and not data.validated_data["overwrite"]:
                # Nicht still überschreiben, was der Verein seit der Meldung geändert hat
                names = ", ".join(FIELD_LABELS.get(k, k) for k in changed)
                return Response(
                    {
                        "detail": gettext(
                            "Seit der Meldung wurde im Verein geändert: {names}. Annehmen "
                            "überschreibt diese Angaben mit der Meldung."
                        ).format(names=names),
                        "conflicts": changed,
                    },
                    status=status.HTTP_409_CONFLICT,
                )
            values = MemberUpdateSerializer(data=cr.data, partial=True)
            values.is_valid(raise_exception=True)
            update_member(self.org, cr.membership, values.validated_data, request.user)
            _sync_login_email(cr)
            cr.status = ChangeRequest.Status.ACCEPTED
        else:
            cr.status = ChangeRequest.Status.REJECTED
        cr.response = data.validated_data.get("response", "")
        cr.decided_by = request.user
        cr.decided_at = timezone.now()
        cr.save()
        from outbox.push import notify_membership

        accepted = cr.status == ChangeRequest.Status.ACCEPTED
        notify_membership(
            cr.membership_id,
            gettext_noop("Deine Änderung wurde übernommen")
            if accepted
            else gettext_noop("Deine Änderung wurde abgelehnt"),
            cr.response or self.org.name,
        )
        return Response(change_request_data(cr))


class CancellationListView(_ClubMixin, APIView):
    """Kündigungen der Mitglieder aus dem Mitgliederbereich."""

    def get(self, request, org_id: int):
        qs = CancellationRequest.objects.filter(organization=self.org).select_related(
            "membership__person"
        )
        wanted = request.query_params.get("status", "pending")
        if wanted != "alle":
            qs = qs.filter(status=wanted)
        return Response([cancellation.request_data(c) for c in qs[:200]])


class CancellationDecisionSerializer(serializers.Serializer):
    accept = serializers.BooleanField()
    response = serializers.CharField(max_length=500, required=False, allow_blank=True)
    # Der Verein darf das Austrittsdatum beim Bestätigen anpassen (z. B. nach Satzung)
    exit_date = serializers.DateField(required=False, allow_null=True)


class CancellationDecisionView(_ClubMixin, APIView):
    @transaction.atomic
    def post(self, request, org_id: int, pk: int):
        c = get_object_or_404(
            CancellationRequest.objects.select_related("membership__person").select_for_update(
                of=("self",)
            ),
            organization=self.org,
            pk=pk,
        )
        data = CancellationDecisionSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        v = data.validated_data
        cancellation.decide(
            self.org,
            c,
            request.user,
            accept=v["accept"],
            response=v.get("response", ""),
            exit_date=v.get("exit_date"),
        )
        return Response(cancellation.request_data(c))


# --- Abteilungsbereich ---


# --- Mitgliederbereich ---


# --- Anmeldelinks (ohne Anmeldung erreichbar) ---

RATE = (10, 15 * 60)  # 10 Versuche je 15 Minuten und IP
