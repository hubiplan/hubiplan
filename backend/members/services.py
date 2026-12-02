"""Regeln der Mitgliederverwaltung (Aufnahme, Aktiv-Prüfung, Verbandsnummer)."""

from __future__ import annotations

import datetime
from dataclasses import dataclass

from django.db import transaction
from django.db.models import F, Max, Min
from django.utils.translation import gettext
from rest_framework.exceptions import ValidationError

from audit.log import diff, record, snapshot
from core.tenancy import rls_bypass
from organizations.models import Organization, PlatformSettings
from organizations.terms import fill

from .models import (
    ContactDetails,
    DepartmentMembership,
    FederationMember,
    Membership,
    MembershipPeriod,
    MemberType,
    MemberTypeAssignment,
    Person,
    PersonKind,
    overlaps,
    today,
)
from .verbund import verbund

CONTACT_FIELDS = ("email", "phone", "street", "postal_code", "city", "country")
# Angaben, die es nur bei Organisationsmitgliedern gibt
ORGANIZATION_FIELDS = (
    "name_suffix",
    "legal_form",
    "legal_form_other",
    "register",
    "vat_id",
    "website",
)


def federation_of(club: Organization) -> Organization | None:
    """Dachverband einer Einheit mit Mitgliedschaften (bei eigenen Mitgliedern
    des Dachverbands er selbst)."""
    if club.type == Organization.Type.FEDERATION:
        return club
    return club.federation


def scope_for(club: Organization) -> Organization:
    return club.federation or club


# --- Kontaktdaten ---


def shared_contacts() -> bool:
    return PlatformSettings.load().person_data_mode == PlatformSettings.PersonData.SHARED


def contact_for(
    person: Person, club: Organization, shared: bool | None = None
) -> ContactDetails | None:
    """Kontaktdaten, wie der Verein sie sieht.

    Gemeinsam gepflegt: der gemeinsame Datensatz. Je Verein: der eigene
    Datensatz, sonst (noch nicht angelegt) der gemeinsame als Vorlage.
    """
    contacts = list(person.contacts.all())
    own = next((c for c in contacts if c.organization_id == club.pk), None)
    common = next((c for c in contacts if c.organization_id is None), None)
    if shared_contacts() if shared is None else shared:
        return common or own
    return own or common


def save_contact(
    person: Person, club: Organization, data: dict, *, only_empty: bool = False
) -> ContactDetails:
    """Kontaktdaten speichern. ``only_empty``: vorhandene gemeinsame Angaben nicht
    überschreiben (Aufnahme einer schon bekannten Person, Audit 02.11. GA-S01)."""
    organization = None if shared_contacts() else club
    only_empty = only_empty and organization is None
    contact = (
        ContactDetails.objects.select_for_update()
        .filter(person=person, organization=organization)
        .first()
    )
    if contact is None:
        template = contact_for(person, club)
        contact = ContactDetails(person=person, organization=organization, scope=person.scope)
        if template:
            for field in CONTACT_FIELDS:
                setattr(contact, field, getattr(template, field))
    for field in CONTACT_FIELDS:
        if field in data and not (only_empty and getattr(contact, field)):
            setattr(contact, field, data[field])
    contact.save()
    return contact


# --- Aktiv-Prüfung und Dachverband ---


def current_type_on(membership: Membership, on: datetime.date) -> MemberType | None:
    assignment = membership.current_type(on)
    return assignment.member_type if assignment else None


def active_elsewhere(person: Person, club: Organization, on: datetime.date) -> str | None:
    """Name des Vereins, in dem die Person am Stichtag schon aktiv ist (oder None).

    Liest bewusst organisationsübergreifend (Systemprüfung); gibt nur den
    Vereinsnamen zurück, keine weiteren Daten.
    """
    federation = federation_of(club)
    if federation is None:
        return None
    with rls_bypass():
        others = (
            Membership.objects.filter(person=person, scope=federation)
            .exclude(organization=club)
            .select_related("organization")
        )
        for membership in others:
            if membership.current_period(on) is None:
                continue
            member_type = current_type_on(membership, on)
            if member_type and member_type.active:
                return membership.organization.name
    return None


def active_elsewhere_between(
    person: Person, club: Organization, start: datetime.date, end: datetime.date | None
) -> str | None:
    """Wie ``active_elsewhere``, aber für einen ganzen Zeitraum (nachgetragene Zeiten,
    Audit 31.10. M31-04): Name des Vereins, in dem die Person irgendwann darin aktiv war."""
    federation = federation_of(club)
    if federation is None:
        return None
    with rls_bypass():
        others = (
            Membership.objects.filter(person=person, scope=federation)
            .exclude(organization=club)
            .select_related("organization")
            .prefetch_related("periods", "type_assignments__member_type")
        )
        for membership in others:
            for period in membership.periods.all():
                if not overlaps(start, end, period.entry_date, period.exit_date):
                    continue
                for ta in membership.type_assignments.all():
                    if not ta.member_type.active:
                        continue
                    if overlaps(ta.valid_from, ta.valid_until, period.entry_date, period.exit_date):
                        a = max(ta.valid_from, period.entry_date)
                        ends = [d for d in (ta.valid_until, period.exit_date) if d]
                        if overlaps(start, end, a, min(ends) if ends else None):
                            return membership.organization.name
    return None


def check_active_rule(
    person: Person, club: Organization, member_type: MemberType, on, membership=None
) -> None:
    if not member_type.active:
        return
    other = active_elsewhere(person, club, on)
    if not other and federation_of(club) is None:
        # Dachverband auf einer anderen Instanz (Verbund): dort nachfragen
        other = verbund().ask_active_elsewhere(club, person, on, membership)
    if other:
        raise ValidationError(
            {
                "member_type": (
                    f"Die Person ist bereits aktives Mitglied in „{other}“. "
                    + fill("{dv_Im}", club)
                    + " ist nur eine aktive Mitgliedschaft erlaubt. Bitte eine nicht aktive "
                    + fill("Art wählen oder eine Wechselanfrage an {e_den_anderen} stellen.", club)
                )
            }
        )


def ensure_federation_member(person: Person, club: Organization) -> FederationMember | None:
    """Vergibt bei der ersten gemeldeten Aufnahme die Verbandsmitgliedsnummer."""
    federation = federation_of(club)
    if federation is None:
        return None
    existing = FederationMember.objects.filter(person=person).first()
    if existing:
        return existing
    # Sperre auf den Dachverband, damit zwei Aufnahmen nicht dieselbe Nummer ziehen
    Organization.objects.select_for_update().filter(pk=federation.pk).first()
    last = FederationMember.objects.filter(scope=federation).aggregate(m=Max("member_number"))["m"]
    return FederationMember.objects.create(
        scope=federation, person=person, member_number=(last or 0) + 1
    )


@dataclass
class FederationStatus:
    is_member: bool
    member_number: int | None
    entry_date: datetime.date | None
    entry_date_manual: bool


def reported_ranges(person: Person, federation: Organization) -> list[tuple]:
    """Zeiträume, in denen eine gemeldete Mitgliedsart galt (über alle Vereine)."""
    ranges = []
    with rls_bypass():
        memberships = Membership.objects.filter(person=person, scope=federation).prefetch_related(
            "periods", "type_assignments__member_type"
        )
        for membership in memberships:
            for period in membership.periods.all():
                for ta in membership.type_assignments.all():
                    if not ta.member_type.reported:
                        continue
                    if overlaps(period.entry_date, period.exit_date, ta.valid_from, ta.valid_until):
                        start = max(period.entry_date, ta.valid_from)
                        ends = [d for d in (period.exit_date, ta.valid_until) if d]
                        ranges.append((start, min(ends) if ends else None))
    return sorted(ranges, key=lambda r: r[0])


def federation_status(person: Person, club: Organization) -> FederationStatus | None:
    federation = federation_of(club)
    if federation is None:
        return None
    fm = FederationMember.objects.filter(person=person).first()
    ranges = reported_ranges(person, federation)
    on = today()
    is_member = any(start <= on and (end is None or end >= on) for start, end in ranges)
    computed = ranges[0][0] if ranges else None
    return FederationStatus(
        is_member=is_member,
        member_number=fm.member_number if fm else None,
        entry_date=(fm.manual_entry_date if fm and fm.manual_entry_date else computed),
        entry_date_manual=bool(fm and fm.manual_entry_date),
    )


# --- Dublettenprüfung ---


def same_birth(person, birth_date, *, year_only: bool = True) -> bool:
    """Gleiches Geburtsdatum (bzw. gleiches Jahr, wenn von der Person nur das Jahr
    bekannt ist). Das Geburtsdatum ist verschlüsselt, daher der Vergleich in Python."""
    if person.birth_date is None or birth_date is None:
        return False
    if person.birth_date == birth_date:
        return True
    return year_only and person.birth_year_only and person.birth_date.year == birth_date.year


def persons_matching(scope_id, last_name: str, first_name: str, birth_date, *, limit: int):
    """Personen im Verbandsbereich mit genau diesem Namen und Geburtsdatum."""
    from .personmarks import candidates, verified

    last, first = (last_name or "").strip(), (first_name or "").strip()
    qs = candidates(scope_id, last, first, birth_date, strict=True).order_by("pk")
    return [p for p in qs if verified(p, last, first, birth_date, strict=True)][:limit]


def check_found(person: Person, club: Organization, data: dict) -> None:
    """Eine vorhandene Person darf nur verknüpft werden, wenn die Dublettensuche sie mit
    den mitgeschickten Angaben findet (Name und Geburtsdatum). Die Personen-ID allein
    berechtigt nicht (Audit 02.11. GA-S01)."""
    if data.get("kind") == "organization" or person.kind == "organization":
        found = (
            data.get("kind") == "organization"
            and person.kind == "organization"
            and person.scope_id == scope_for(club).pk
            and person.last_name.strip().casefold()
            == (data.get("last_name") or "").strip().casefold()
        )
        if not found:
            raise ValidationError({"person": gettext("Unbekannte Person.")})
        return
    missing = [f for f in ("last_name", "first_name", "birth_date") if not data.get(f)]
    if missing:
        raise ValidationError({f: gettext("Pflichtfeld.") for f in missing})
    last_name = data["last_name"].strip().casefold()
    first_name = data["first_name"].strip().casefold()
    names = (person.last_name.strip().casefold(), person.first_name.strip().casefold())
    found = (
        person.scope_id == scope_for(club).pk
        and (names[0] == last_name or names[1] == first_name)
        and same_birth(person, data["birth_date"])
    )
    if not found:
        raise ValidationError({"person": gettext("Unbekannte Person.")})


def find_duplicates(
    club: Organization, last_name: str, first_name: str, birth_date, *, organization=False
):
    """Mögliche Dubletten im Verbandsbereich: gleiches Geburtsdatum und Name, bei
    Organisationen gleicher Name.

    Die Personentabelle ist per RLS auf den Verbandsbereich beschränkt.
    """
    scope = scope_for(club)
    from .personmarks import candidates, verified
    from .personsearch import ordered

    last, first = last_name.strip(), ("" if organization else first_name.strip())
    qs = ordered(
        candidates(scope.pk, last, first, birth_date, strict=False, organization=organization),
        "last_name",
        "first_name",
    )
    found = [
        p
        for p in qs.select_related("federation")
        if verified(p, last, first, birth_date, strict=False, organization=organization)
    ]
    return found[:10]


def name_key(last_name: str, first_name: str) -> tuple[str, str]:
    from .personsearch import normalize

    return normalize((last_name or "").strip()), normalize((first_name or "").strip())


def club_name_index(club: Organization) -> dict[tuple[str, str], list[int]]:
    """Personen-IDs der (auch früheren) Mitglieder des Vereins nach Name und Vorname."""
    index: dict[tuple[str, str], list[int]] = {}
    for pid, last, first in Membership.objects.filter(
        organization=club, person__kind=PersonKind.PERSON
    ).values_list("person_id", "person__last_name", "person__first_name"):
        index.setdefault(name_key(last, first), []).append(pid)
    return index


def club_namesakes(
    club: Organization, last_name: str, first_name: str, *, index: dict | None = None
) -> list[Person]:
    """Personen gleichen Namens, die schon Mitglied dieses Vereins sind oder waren.

    Ohne Geburtsdatum gibt es keine Suche im Verbandsbereich; der Verein sieht so
    wenigstens seine eigenen Mitglieder gleichen Namens."""
    key = name_key(last_name, first_name)
    if not all(key):
        return []
    ids = (club_name_index(club) if index is None else index).get(key, [])
    return list(Person.objects.filter(pk__in=ids).order_by("pk")[:10])


def lock_person(person_id: int) -> None:
    """Person sperren (vereinsübergreifend, daher ohne RLS), damit Prüfungen wie
    „nur eine aktive Mitgliedschaft“ nicht von einer gleichzeitigen Aufnahme oder
    einem Artwechsel in einem anderen Verein überholt werden."""
    with rls_bypass():
        Person.objects.select_for_update().filter(pk=person_id).first()


# --- Aufnahme ---


def _following(numbers) -> str:
    """Nächste Nummer nach den reinen Zahlen in ``numbers``; führende Nullen bleiben."""
    numbers = [n.strip() for n in numbers if n and n.strip().isdigit()]
    if not numbers:
        return "1"
    # Breite der längsten Nummer mit führender Null: so schreibt der Verein seine Nummern
    width = max((len(n) for n in numbers if n.startswith("0")), default=0)
    return str(max(int(n) for n in numbers) + 1).zfill(width)


def _numeric_club_numbers(membership_model, organization_id) -> list[str]:
    return list(
        membership_model.objects.filter(
            organization_id=organization_id, club_number__regex=r"^[0-9]+$"
        ).values_list("club_number", flat=True)
    )


def next_club_number(club: Organization, also_taken=()) -> str:
    """Nächste Mitgliedsnummer im Verein, wenn keine von Hand vergeben wird.

    Höchste reine Zahl unter den Nummern des Vereins (auch ehemalige Mitglieder) plus 1.
    Nummern mit Buchstaben zählen nicht mit. Führende Nullen („0042“) bleiben erhalten.
    Sperrt den Verein, damit zwei gleichzeitige Aufnahmen nicht dieselbe Nummer ziehen.
    """
    Organization.objects.select_for_update().filter(pk=club.pk).first()
    return _following(_numeric_club_numbers(Membership, club.pk) + list(also_taken))


def fill_missing_club_numbers(membership_model=Membership) -> int:
    """Gibt allen Mitgliedschaften ohne Nummer eine (Nachvergabe, Migration 0030).

    Je Verein in Eintrittsreihenfolge (frühester Zeitraum, dann Anlage), weiter nach der
    höchsten vorhandenen Zahl. Gelöschte Mitgliedschaften (Löschfrist) bleiben ohne Nummer.
    Nimmt das Modell als Argument, damit die Migration ihr historisches Modell übergeben kann.
    """
    missing = membership_model.objects.filter(club_number="", purged_at__isnull=True)
    changed = 0
    for organization_id in sorted(set(missing.values_list("organization_id", flat=True))):
        rows = list(
            missing.filter(organization_id=organization_id)
            .annotate(first_entry=Min("periods__entry_date"))
            .order_by(F("first_entry").asc(nulls_last=True), "pk")
        )
        number = _following(_numeric_club_numbers(membership_model, organization_id))
        for row in rows:
            row.club_number = number
            number = str(int(number) + 1).zfill(len(number))
        membership_model.objects.bulk_update(rows, ["club_number"], batch_size=500)
        changed += len(rows)
    return changed


@transaction.atomic
def admit(club: Organization, data: dict, *, keep_contact: bool = False) -> Membership:
    """Nimmt eine Person auf: neue Person oder Verknüpfung mit vorhandener.

    ``keep_contact``: bei einer vorhandenen Person gemeinsame Kontaktangaben nur ergänzen,
    nicht überschreiben (direkte Aufnahme ohne Zustimmung des bisherigen Vereins)."""
    scope = scope_for(club)
    member_type: MemberType = data["member_type"]
    entry_date: datetime.date = data["entry_date"]
    person: Person | None = data.get("person")

    if person is not None:
        if person.scope_id != scope.pk:
            raise ValidationError({"person": gettext("Unbekannte Person.")})
        lock_person(person.pk)
        if Membership.objects.filter(organization=club, person=person).exists():
            raise ValidationError(
                {
                    "person": (
                        fill("Die Person ist oder war bereits Mitglied {e_im}. ", club)
                        + "Bitte den Wiedereintritt in der Mitgliedsakte nutzen."
                    )
                }
            )
        if data.get("gender") and not person.gender:
            person.gender = data["gender"]
            person.save(update_fields=["gender"])
        if data.get("title") and not person.title:
            person.title = data["title"]
            person.save(update_fields=["title"])
    else:
        keep_contact = False
        organization = data.get("kind") == PersonKind.ORGANIZATION
        person = Person.objects.create(
            scope=scope,
            kind=PersonKind.ORGANIZATION if organization else PersonKind.PERSON,
            last_name=data["last_name"].strip(),
            first_name="" if organization else data["first_name"].strip(),
            birth_date=None if organization else data.get("birth_date"),
            gender="" if organization else data.get("gender", ""),
            title="" if organization else data.get("title", ""),
            **{f: data.get(f, "") for f in ORGANIZATION_FIELDS if organization},
            size=data.get("size") if organization else None,
        )

    check_active_rule(person, club, member_type, entry_date)

    club_number = (data.get("club_number") or "").strip() or next_club_number(club)
    membership = Membership.objects.create(
        organization=club, scope=scope, person=person, club_number=club_number
    )
    MembershipPeriod.objects.create(organization=club, membership=membership, entry_date=entry_date)
    MemberTypeAssignment.objects.create(
        organization=club, membership=membership, member_type=member_type, valid_from=entry_date
    )
    contact = {k: data[k] for k in CONTACT_FIELDS if k in data}
    if contact:
        save_contact(person, club, contact, only_empty=keep_contact)
    for department in data.get("departments", []):
        DepartmentMembership.objects.create(
            organization=club, membership=membership, department=department, valid_from=entry_date
        )
    if member_type.reported:
        ensure_federation_member(person, club)
    return membership


def remove_role_holders(org, user, role) -> None:
    """Entfernt alle Inhaber-Einträge einer Rolle (mit Protokoll), z. B. vor dem Löschen."""
    for holder in role.holders.select_related("membership__person"):
        record(
            org,
            user,
            "delete",
            holder,
            diff(snapshot(holder), {}),
            person=holder.membership.person,
        )
        holder.delete()


def end_unit_memberships(org, user, membership, current: list, on: datetime.date) -> None:
    """Wechsel der Untereinheit: die bisherigen Zugehörigkeiten enden am Vortag."""
    for dm in current:
        if dm.valid_from >= on:
            raise ValidationError(
                gettext(
                    "Die bisherige Zugehörigkeit beginnt erst an diesem Tag. Bitte ein "
                    "späteres Datum wählen oder im Browser korrigieren."
                )
            )
        before = snapshot(dm)
        dm.valid_until = on - datetime.timedelta(days=1)
        dm.save()
        record(
            org,
            user,
            "update",
            dm,
            diff(before, snapshot(dm)),
            person=membership.person,
        )


def one_primary(instance) -> None:
    """Genau ein Hauptansprechpartner: der zuletzt gewählte bzw. der erste."""
    from .models import ContactPerson

    others = ContactPerson.objects.filter(membership_id=instance.membership_id).exclude(
        pk=instance.pk
    )
    if instance.is_primary:
        others.filter(is_primary=True).update(is_primary=False)
    elif not others.filter(is_primary=True).exists():
        instance.is_primary = True
        instance.save(update_fields=["is_primary"])


def contact_email(club, contact) -> str:
    """E-Mail-Adresse eines Ansprechpartners (verknüpft: aus seiner Akte)."""
    if contact.person_id is not None:
        linked = contact_for(contact.person, club)
        email = linked.email if linked else ""
    else:
        email = contact.email
    if not email:
        raise ValidationError(
            gettext("Für diesen Ansprechpartner ist keine E-Mail-Adresse hinterlegt.")
        )
    return email.lower()


def email_of(membership: Membership) -> str:
    """Mailadresse für Benachrichtigungen an ein Mitglied (aus dem Kontakt seiner Akte)."""
    contact = contact_for(membership.person, membership.organization)
    return contact.email.lower() if contact and contact.email else ""
