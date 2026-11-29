"""Was die Mitglieder den Einheiten anmelden (``organizations/facts.py``, ``steps.py``).

Die Einheiten liegen unter den Fachmodulen und importieren die Mitglieder nicht. Was sie über
Mitglieder wissen oder bei ihnen auslösen müssen (Einheit löschen, Art der Einheit wechseln,
Impressum, Köderdaten), steht hier und wird in ``apps.py`` angemeldet.
"""

from __future__ import annotations

import logging

from django.db import models, transaction

from .models import (
    ContactDetails,
    FederationMember,
    Membership,
    MembershipPeriod,
    MemberType,
    MemberTypeAssignment,
    Person,
    with_title,
)

logger = logging.getLogger(__name__)


# --- Auskünfte ---


def has_any(org) -> bool:
    """Führt die Einheit Mitglieder? Es gilt der Zeilenschutz des Aufrufers."""
    return Membership.objects.filter(organization=org).exists()


def ever_had(org_ids: list[int]) -> bool:
    """Hat eine dieser Einheiten je ein Mitglied geführt (auch ausgetretene)?"""
    return Membership._base_manager.filter(organization_id__in=org_ids).exists()


def has_org_members(org) -> bool:
    return Membership.objects.filter(organization=org, person__kind="organization").exists()


def reports_types(org) -> bool:
    return MemberType.objects.filter(organization=org, reported=True).exists()


def record(org, membership_id):
    """Mitgliedsakte der Einheit mit dieser Nummer oder ``None``."""
    return Membership.objects.filter(organization=org, pk=membership_id).first()


def contact(person, org) -> tuple[str, str] | None:
    """E-Mail und Telefon, wie die Einheit sie sieht."""
    from .services import contact_for

    found = contact_for(person, org)
    return (found.email, found.phone) if found else None


def only_in(unit_ids: list[int]) -> set[int]:
    """Personen aus einem fremden Datenbereich (Dachverband), die in diesen Einheiten
    Mitglied sind: Nach dem Löschen der Einheiten fände sie sonst kein Löschlauf mehr
    (Gesamtaudit 15.11., PF-15)."""
    return set(
        Membership.objects.filter(organization_id__in=unit_ids)
        .exclude(person__scope_id__in=unit_ids)
        .values_list("person_id", flat=True)
    )


# --- Köderdaten (organizations/decoys.py): erfundene Mitglieder der Plattform ---


def _decoys():
    return (
        Membership.objects.filter(organization__type="platform")
        .select_related("person")
        .order_by("pk")
    )


def decoys() -> list[dict]:
    result = []
    for membership in _decoys():
        person = membership.person
        found = person.contacts.order_by("pk").first()
        result.append(
            {
                "id": membership.pk,
                "name": f"{person.first_name} {person.last_name}".strip(),
                "email": found.email if found else "",
                "place": f"{found.postal_code} {found.city}" if found else "",
                "created": membership.created_at.date().isoformat(),
            }
        )
    return result


def create_decoy(platform, data: dict) -> int:
    """Köder als Mitglied der Plattform anlegen; ``data`` sind die erfundenen Angaben."""
    person = Person.objects.create(
        scope=platform,
        last_name=data["last_name"],
        first_name=data["first_name"],
        birth_date=data["birth_date"],
        gender=data["gender"],
    )
    ContactDetails.objects.create(
        scope=platform,
        person=person,
        organization=None,
        email=data["email"],
        street=data["street"],
        postal_code=data["postal_code"],
        city=data["city"],
    )
    member_type, _ = MemberType.objects.get_or_create(organization=platform, name="Mitglied")
    membership = Membership.objects.create(
        organization=platform,
        scope=platform,
        person=person,
        club_number=data["club_number"],
    )
    MembershipPeriod.objects.create(
        organization=platform, membership=membership, entry_date=data["entry_date"]
    )
    MemberTypeAssignment.objects.create(
        organization=platform,
        membership=membership,
        member_type=member_type,
        valid_from=data["entry_date"],
    )
    return membership.pk


def delete_decoy(pk: int) -> bool:
    membership = _decoys().filter(pk=pk).first()
    if membership is None:
        return False
    person = membership.person
    membership.delete()
    if not person.memberships.exists():
        ContactDetails.objects.filter(person=person).delete()
        person.delete()
    return True


# --- Einheit löschen (organizations/deletion.py) ---


def _person_still_used(person) -> bool:
    """Verweist außer Kontaktdaten und Verbandsmeldung noch etwas auf die Person?

    Alle Rückbeziehungen zählen, auch SET_NULL und CASCADE (Amt im Dachverband, Verbandsehrung,
    Würde, Qualifikation, Zusatzfelder …): Das Löschen der Person würde sie sonst still mitlöschen
    oder die Verknüpfung kappen. Generisch über ``_meta.related_objects``, damit neue Verweise
    von selbst zählen."""
    for rel in person._meta.related_objects:
        if rel.related_model in (ContactDetails, FederationMember):
            continue
        if rel.related_model._base_manager.filter(**{rel.field.name: person}).exists():
            return True
    return False


def erase_orphaned_persons(person_ids: set[int]) -> int:
    """Personen ohne verbleibende Mitgliedschaft samt gemeinsamen Kontaktdaten und
    Verbandsmeldung löschen. Verweist sonst noch etwas auf eine Person (z. B. eine Würde oder
    Ehrung im Dachverband), bleibt sie stehen; das meldet das Protokoll des Workers."""
    count = 0
    for pk in sorted(person_ids):
        person = Person.objects.filter(pk=pk, memberships__isnull=True).first()
        if person is None:
            continue
        if _person_still_used(person):
            logger.info("Person %s nach Einheitenlöschung behalten (weitere Verweise)", pk)
            continue
        try:
            with transaction.atomic():
                ContactDetails.objects.filter(person=person).delete()
                FederationMember.objects.filter(person=person).delete()
                person.delete()
        except (models.ProtectedError, models.RestrictedError):
            logger.info("Person %s nach Einheitenlöschung behalten (weitere Verweise)", pk)
            continue
        count += 1
    return count


def note_erased_unit(org_id: int, created_at) -> None:
    from . import loeschliste

    loeschliste.note_unit(org_id, created_at)


def remove_role_holders(org, user, role) -> None:
    from .services import remove_role_holders as remove

    remove(org, user, role)


FACTS = {
    "members.contact": contact,
    "members.decoys": decoys,
    "members.ever_had": ever_had,
    "members.has_any": has_any,
    "members.has_org_members": has_org_members,
    "members.only_in": only_in,
    "members.record": record,
    "members.reports_types": reports_types,
    "members.titled_name": with_title,
}
STEPS = {
    "members.create_decoy": create_decoy,
    "members.delete_decoy": delete_decoy,
    "members.erase_orphans": erase_orphaned_persons,
    "members.note_erased_unit": note_erased_unit,
    "members.remove_role_holders": remove_role_holders,
}
