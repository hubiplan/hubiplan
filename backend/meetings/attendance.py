"""Anwesenheit in Versammlungen: Name einer Person und Bestätigung zurücknehmen."""

from __future__ import annotations

from django.utils.translation import gettext as _
from rest_framework.exceptions import ValidationError


def unconfirm(meeting) -> None:
    """Geänderter Inhalt: Bestätigungen des Protokolls gelten nicht mehr."""
    if meeting.chair_confirmed_at or meeting.taker_confirmed_at:
        meeting.chair_confirmed_by = meeting.taker_confirmed_by = None
        meeting.chair_confirmed_at = meeting.taker_confirmed_at = None
        meeting.version += 1
        meeting.save()


def person_name(membership) -> str:
    person = membership.person
    if person.is_organization:
        return person.display_name
    return f"{person.first_name} {person.last_name}".strip()


def set_delegate(record_, data, org) -> None:
    """Vertreter eines Organisationsmitglieds festhalten: ein Ansprechpartner mit „vertritt
    in Versammlungen“ oder ein frei eingegebener Name. Keine Vollmacht, geht auch, wenn die
    Art keine Vollmachten erlaubt (J4)."""
    from members.models import ContactPerson, Membership

    membership = record_.membership
    if membership is None or not membership.person.is_organization:
        raise ValidationError(
            {"status": _("„Durch Vertreter“ gibt es nur bei Organisationsmitgliedern.")}
        )
    if data.get("delegate"):
        contact = (
            ContactPerson.objects.filter(membership=membership, pk=data["delegate"])
            .select_related("person")
            .first()
        )
        if contact is None:
            raise ValidationError({"delegate": _("Unbekannter Ansprechpartner.")})
        record_.delegate_name = contact.display_name
        if contact.person_id:
            record_.delegate_membership = Membership.objects.filter(
                organization=org, person_id=contact.person_id
            ).first()
        return
    name = (data.get("delegate_name") or "").strip()
    if not name:
        raise ValidationError({"delegate_name": _("Bitte den Vertreter angeben.")})
    record_.delegate_name = name


def enter(org, meeting, data: dict) -> None:
    """Anwesenheit eintragen oder ändern: Mitglied (``membership``) oder Gast (``name``).

    Prüft Vertretung und Vollmacht und nimmt die Bestätigung des Protokolls zurück."""
    from django.shortcuts import get_object_or_404

    from members.models import Membership

    from . import services
    from .models import Attendance

    voter_ids = set(services.voters(meeting).values_list("pk", flat=True))
    if data.get("membership"):
        membership = get_object_or_404(
            Membership.objects.filter(organization=org).select_related("person"),
            pk=data["membership"],
        )
        record_, _created = Attendance.objects.get_or_create(
            meeting=meeting,
            membership=membership,
            defaults={
                "organization": org,
                "name": person_name(membership),
                "status": data["status"],
            },
        )
        record_.voter = membership.pk in voter_ids
    else:
        name = (data.get("name") or "").strip()
        if not name:
            raise ValidationError({"name": _("Bitte einen Namen angeben.")})
        record_ = Attendance(organization=org, meeting=meeting, name=name)
    record_.status = data["status"]
    record_.mode = Attendance.Mode.MANUAL
    record_.represented_by = None
    record_.delegate_name = ""
    record_.delegate_membership = None
    if record_.status == Attendance.Status.DELEGATE:
        set_delegate(record_, data, org)
    if record_.status == Attendance.Status.REPRESENTED:
        if not meeting.kind.proxies_allowed:
            raise ValidationError(
                {"status": _("Bei dieser Art ist keine Vertretung mit Vollmacht vorgesehen.")}
            )
        holder = meeting.attendance.filter(
            pk=data.get("represented_by") or 0, status=Attendance.Status.PRESENT
        ).first()
        if (
            holder is None
            or holder.membership_id not in voter_ids
            or holder.pk == record_.pk
            or not record_.voter
        ):
            raise ValidationError(
                {
                    "represented_by": _(
                        "Vertreten kann nur ein anwesendes stimmberechtigtes Mitglied."
                    )
                }
            )
        record_.represented_by = holder
    record_.save()
    unconfirm(meeting)
    if record_.status != Attendance.Status.PRESENT:
        # Wer nicht mehr da ist, vertritt auch niemanden mehr
        record_.proxies.update(status=Attendance.Status.EXCUSED, represented_by=None)
