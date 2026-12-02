"""Abläufe der Mitgliedschaft (Meilenstein 3).

Alle Abläufe führt ein Vorstand mit Bearbeitungsrecht aus; die Views schreiben
jeden Schritt ins Änderungsprotokoll.
"""

from __future__ import annotations

import datetime
import logging
from contextlib import contextmanager

from dateutil.relativedelta import relativedelta
from django.db import transaction
from django.db.models import Q
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework.exceptions import ValidationError

from audit.models import AuditEntry
from core.encfields import update_encrypted
from core.i18n import date_text
from core.tenancy import rls_bypass, tenant_context
from organizations.models import Organization, PlatformSettings
from organizations.terms import fill

from . import services
from .models import (
    BillingAddress,
    ContactDetails,
    ContactPerson,
    DepartmentMembership,
    DepartmentRoleHolder,
    ExitReason,
    Household,
    HouseholdMember,
    Membership,
    MembershipPeriod,
    MemberType,
    MemberTypeAssignment,
    TransferRequest,
    overlaps,
    today,
)

logger = logging.getLogger(__name__)

ONE_DAY = datetime.timedelta(days=1)


def lock(membership: Membership) -> None:
    """Person und Mitgliedschaft sperren, bevor ein Ablauf ihren Zustand prüft.

    Zwei gleichzeitige Abläufe (z. B. zweimal Austritt, Artwechsel neben einer
    Wechselanfrage) laufen so nacheinander; der zweite sieht den Stand des ersten.
    Reihenfolge immer Person vor Mitgliedschaft, damit sich nichts verklemmt."""
    services.lock_person(membership.person_id)
    Membership.objects.select_for_update().filter(pk=membership.pk).first()


def _open_period(membership: Membership, on: datetime.date) -> MembershipPeriod:
    period = membership.current_period(on)
    if period is None:
        raise ValidationError(gettext("Zu diesem Datum besteht keine Mitgliedschaft."))
    return period


# --- Mitgliedsart wechseln ---


@transaction.atomic
def change_type(membership: Membership, new_type: MemberType, on: datetime.date) -> None:
    """Die alte Art endet am Vortag, der Mitgliedszeitraum läuft weiter."""
    lock(membership)
    _open_period(membership, on)
    if new_type.organization_id != membership.organization_id or new_type.is_archived:
        raise ValidationError({"member_type": gettext("Diese Mitgliedsart ist nicht verfügbar.")})
    current = membership.current_type(on)
    if current and current.member_type_id == new_type.pk:
        raise ValidationError({"member_type": gettext("Das ist bereits die aktuelle Art.")})
    if current and current.valid_from >= on:
        raise ValidationError(
            {"valid_from": gettext("Der Stichtag muss nach dem Beginn der jetzigen Art liegen.")}
        )
    later = membership.type_assignments.filter(valid_from__gt=on).order_by("valid_from").first()
    if later is not None:
        # Sonst überschnitten sich die neue und die spätere Art (Datenaudit 08.11. DR-04)
        raise ValidationError(
            {
                "valid_from": gettext(
                    "Ab {day} ist schon die Art „{name}“ eingetragen. Bitte zuerst diese "
                    "spätere Art ändern oder entfernen."
                ).format(day=date_text(later.valid_from), name=later.member_type.name)
            }
        )
    services.check_active_rule(membership.person, membership.organization, new_type, on, membership)
    if current:
        current.valid_until = on - ONE_DAY
        current.save()
    period = membership.current_period(on)
    MemberTypeAssignment.objects.create(
        organization=membership.organization,
        membership=membership,
        member_type=new_type,
        valid_from=on,
        valid_until=period.exit_date if period else None,
    )
    if new_type.reported:
        services.ensure_federation_member(membership.person, membership.organization)


# --- Austritt ---


@transaction.atomic
def exit_membership(
    membership: Membership, exit_date: datetime.date, reason: str, note: str = ""
) -> None:
    """Zeitraum schließen; Art, Abteilungen und Abteilungsrollen enden mit."""
    if reason not in ExitReason.values:
        raise ValidationError({"exit_reason": gettext("Unbekannter Austrittsgrund.")})
    lock(membership)
    period = membership.periods.filter(exit_date__isnull=True).first()
    if period is None:
        raise ValidationError(gettext("Die Mitgliedschaft ist bereits beendet."))
    if exit_date < period.entry_date:
        raise ValidationError({"exit_date": gettext("Der Austritt liegt vor dem Eintritt.")})
    period.exit_date = exit_date
    period.exit_reason = reason
    period.note = note[:200]
    period.save()
    open_until = Q(valid_until__isnull=True) | Q(valid_until__gt=exit_date)
    for qs in (
        membership.type_assignments.filter(open_until),
        membership.department_memberships.filter(open_until),
        membership.department_roles.filter(open_until),
        # Haushalte und Firmen (H1)
        membership.household_links.filter(open_until),
    ):
        for item in qs:
            if item.valid_from > exit_date:
                item.delete()  # erst nach dem Austritt beginnend: entfällt
            else:
                item.valid_until = exit_date
                item.save()


# --- Ein-/Austritt korrigieren (Datenaudit 08.11. DA-01, FD-01) ---


def _item_label(item) -> str:
    if isinstance(item, MemberTypeAssignment):
        return gettext("Die Mitgliedsart")
    if isinstance(item, DepartmentMembership):
        return gettext("Die Untereinheit")
    if isinstance(item, HouseholdMember):
        return gettext("Der Haushalt")
    return gettext("Das Amt")


def _period_items(membership: Membership):
    return (
        membership.type_assignments.all(),
        membership.department_memberships.all(),
        membership.department_roles.all(),
        membership.household_links.all(),
    )


@transaction.atomic
def correct_period(
    membership: Membership,
    period_id: int,
    *,
    entry_date: datetime.date,
    exit_date: datetime.date | None,
    exit_reason: str = "",
) -> MembershipPeriod:
    """Eintritts- oder Austrittsdatum eines Zeitraums berichtigen.

    Art, Untereinheiten und Ämter, die am alten Eintritt begannen bzw. am alten Austritt
    endeten, ziehen mit. Ohne Austrittsdatum ist der Austritt aufgehoben: Diese Zeiten laufen
    wieder offen, der Austrittsgrund wird geleert."""
    lock(membership)
    period = membership.periods.select_for_update().filter(pk=period_id).first()
    if period is None:
        raise ValidationError(gettext("Zeitraum nicht gefunden."))
    if exit_date is None:
        exit_reason = ""
    elif exit_reason not in ExitReason.values:
        raise ValidationError({"exit_reason": gettext("Bitte einen Grund angeben.")})
    if exit_date is not None and exit_date < entry_date:
        raise ValidationError({"exit_date": gettext("Der Austritt liegt vor dem Eintritt.")})
    birth = membership.person.birth_date
    if birth is not None and entry_date < birth:
        raise ValidationError({"entry_date": gettext("Der Eintritt liegt vor der Geburt.")})
    for other in membership.periods.exclude(pk=period.pk):
        if overlaps(entry_date, exit_date, other.entry_date, other.exit_date):
            raise ValidationError(
                gettext("Der Zeitraum überschneidet sich mit einem anderen Zeitraum.")
            )
    old_entry, old_exit = period.entry_date, period.exit_date
    inside = []
    for qs in _period_items(membership):
        for item in qs:
            ends = item.valid_until
            if item.valid_from >= old_entry and (old_exit is None or item.valid_from <= old_exit):
                inside.append(item)
            elif ends is not None and ends >= old_entry and (old_exit is None or ends <= old_exit):
                inside.append(item)
    for item in inside:
        start = entry_date if item.valid_from == old_entry else item.valid_from
        end = item.valid_until
        if old_exit is not None and end == old_exit:
            end = exit_date
        elif old_exit is None and end is None:
            end = exit_date
        if end is not None and start > end:
            raise ValidationError(
                gettext(
                    "{what} liegt mit dem neuen Datum außerhalb der Mitgliedschaft "
                    "({start} bis {end}). Bitte zuerst dort berichtigen."
                ).format(
                    what=_item_label(item),
                    start=date_text(item.valid_from),
                    end=date_text(item.valid_until) if item.valid_until else gettext("offen"),
                )
            )
        item._corrected = (start, end)
    if exit_date is None and old_exit is not None:
        # Austritt aufheben: aktive Art wieder offen, nur eine aktive Mitgliedschaft
        current = next(
            (
                i
                for i in inside
                if isinstance(i, MemberTypeAssignment) and i.valid_until == old_exit
            ),
            None,
        )
        if current is not None:
            services.check_active_rule(
                membership.person,
                membership.organization,
                current.member_type,
                old_exit + ONE_DAY,
                membership,
            )
    for item in inside:
        start, end = item._corrected
        if (start, end) != (item.valid_from, item.valid_until):
            item.valid_from, item.valid_until = start, end
            item.save()
    period.entry_date = entry_date
    period.exit_date = exit_date
    period.exit_reason = exit_reason
    period.save()
    return period


# --- Wiedereintritt ---


@transaction.atomic
def reenter(
    membership: Membership,
    entry_date: datetime.date,
    member_type: MemberType,
    contact: dict | None = None,
) -> None:
    """Neuer Zeitraum; alte Zeiträume, Verbandsnummer usw. bleiben erhalten."""
    lock(membership)
    if membership.periods.filter(exit_date__isnull=True).exists():
        raise ValidationError(gettext("Die Person ist noch Mitglied."))
    last = membership.periods.order_by("-entry_date").first()
    if last and last.exit_date and entry_date <= last.exit_date:
        raise ValidationError(
            {"entry_date": gettext("Der Wiedereintritt muss nach dem letzten Austritt liegen.")}
        )
    if member_type.organization_id != membership.organization_id or member_type.is_archived:
        raise ValidationError({"member_type": gettext("Diese Mitgliedsart ist nicht verfügbar.")})
    club = membership.organization
    services.check_active_rule(membership.person, club, member_type, entry_date, membership)
    MembershipPeriod.objects.create(organization=club, membership=membership, entry_date=entry_date)
    MemberTypeAssignment.objects.create(
        organization=club, membership=membership, member_type=member_type, valid_from=entry_date
    )
    if contact:
        services.save_contact(membership.person, club, contact)
    elif services.contact_for(membership.person, club) is None:
        raise ValidationError({"email": gettext("Bitte die Kontaktdaten neu erfassen.")})
    if member_type.reported:
        services.ensure_federation_member(membership.person, club)
    if membership.purged_at:
        membership.purged_at = None
        membership.save()
        from . import loeschliste

        loeschliste.note_readmitted(membership)


# --- Wechselanfrage ---


def active_membership_elsewhere(person, club: Organization, on) -> Membership | None:
    federation = club.federation
    if federation is None:
        return None
    with rls_bypass():
        for membership in (
            Membership.objects.filter(person=person, scope=federation)
            .exclude(organization=club)
            .select_related("organization")
        ):
            if membership.current_period(on) is None:
                continue
            member_type = services.current_type_on(membership, on)
            if member_type and member_type.active:
                return membership
    return None


@transaction.atomic
def create_transfer(club: Organization, user, data: dict) -> TransferRequest:
    person = data["person"]
    member_type: MemberType = data["member_type"]
    entry_date = data["entry_date"]
    if not member_type.active:
        raise ValidationError(
            {
                "member_type": gettext(
                    "Eine Wechselanfrage braucht es nur für eine aktive Mitgliedsart."
                )
            }
        )
    if person.scope_id != services.scope_for(club).pk:
        raise ValidationError({"person": gettext("Unbekannte Person.")})
    # Gegen zwei gleichzeitige Anfragen für dieselbe Person
    services.lock_person(person.pk)
    other = active_membership_elsewhere(person, club, entry_date)
    if other is None:
        raise ValidationError(
            {
                "person": fill(
                    "Die Person ist in keinem anderen {e_sg} aktiv – bitte direkt aufnehmen.", club
                )
            }
        )
    with rls_bypass():
        if TransferRequest.objects.filter(
            person=person, to_org=club, status=TransferRequest.Status.PENDING
        ).exists():
            raise ValidationError(gettext("Es gibt bereits eine offene Wechselanfrage."))
        request = TransferRequest.objects.create(
            scope=services.scope_for(club),
            person=person,
            from_org=other.organization,
            to_org=club,
            member_type=member_type,
            member_type_name=member_type.name,
            entry_date=entry_date,
            admission=data.get("admission", {}),
            message=data.get("message", ""),
            created_by=user,
        )
    if request.from_org.is_remote:
        # Alter Verein auf einer anderen Instanz (Verbund): Anfrage dorthin
        from peering import transfers

        transfers.ask_from_side(request)
    return request


@transaction.atomic
def cancel_transfer(request: TransferRequest) -> TransferRequest:
    """Der neue Verein zieht seine offene Anfrage zurück. Gleiche Sperren wie bei der
    Entscheidung: Eine gleichzeitige Zustimmung wird nicht überschrieben (Audit ID-V01)."""
    services.lock_person(request.person_id)
    with rls_bypass():
        current = TransferRequest.objects.select_for_update().get(pk=request.pk)
    if current.status != TransferRequest.Status.PENDING:
        raise ValidationError(gettext("Die Anfrage ist bereits erledigt."))
    current.status = TransferRequest.Status.CANCELLED
    current.save()
    if current.from_org.is_remote:
        from peering import transfers

        transfers.cancelled(current)
    return current


@transaction.atomic
def decide_transfer(
    request: TransferRequest,
    user,
    decision: str,
    response: str = "",
    new_type: MemberType | None = None,
) -> Membership | None:
    """Der alte Verein entscheidet. Bei Zustimmung wird die Aufnahme im neuen
    Verein aktiv gespeichert; Nummer und Dachverbandseintritt bleiben gleich."""
    # Person, dann Anfrage sperren und den Stand erneut lesen: Eine zweite,
    # gleichzeitige Entscheidung sieht dann „bereits erledigt“
    services.lock_person(request.person_id)
    with rls_bypass():
        current = TransferRequest.objects.select_for_update().get(pk=request.pk)
    request.status = current.status
    if request.status != TransferRequest.Status.PENDING:
        raise ValidationError(gettext("Die Anfrage ist bereits erledigt."))
    request.decided_by = user
    request.decided_at = timezone.now()
    request.response = response[:500]
    if decision == "reject":
        request.status = TransferRequest.Status.REJECTED
        with rls_bypass():
            request.save()
        _notify_remote_to_side(request)
        return None

    old = Membership.objects.get(organization=request.from_org, person=request.person)
    if decision == TransferRequest.Decision.EXIT:
        exit_membership(old, request.entry_date - ONE_DAY, ExitReason.TRANSFER)
    elif decision == TransferRequest.Decision.CHANGE_TYPE:
        if new_type is None or new_type.active:
            raise ValidationError({"member_type": gettext("Bitte eine nicht aktive Art wählen.")})
        change_type(old, new_type, request.entry_date)
    else:
        raise ValidationError({"decision": gettext("Unbekannte Entscheidung.")})
    request.status = TransferRequest.Status.ACCEPTED
    request.decision = decision
    return admit_after_transfer(request)


def _notify_remote_to_side(request: TransferRequest) -> bool:
    """Neuer Verein auf einer anderen Instanz (Verbund): Entscheidung dorthin melden."""
    if not request.to_org.is_remote:
        return False
    from peering import transfers

    transfers.decided(request)
    return True


@transaction.atomic
def complete_remote_transfer(request: TransferRequest, decision: str, response: str = ""):
    """Der alte Verein liegt auf einer anderen Instanz und hat dort entschieden."""
    services.lock_person(request.person_id)
    with rls_bypass():
        current = TransferRequest.objects.select_for_update().get(pk=request.pk)
    if current.status != TransferRequest.Status.PENDING:
        return None
    request.decided_at = timezone.now()
    request.response = response[:500]
    if decision not in TransferRequest.Decision.values:
        request.status = TransferRequest.Status.REJECTED
        with rls_bypass():
            request.save()
        _notify_remote_to_side(request)
        return None
    request.status = TransferRequest.Status.ACCEPTED
    request.decision = decision
    return admit_after_transfer(request)


def admit_after_transfer(request: TransferRequest) -> Membership | None:
    """Aufnahme im neuen Verein – Systemschritt im Kontext des neuen Vereins."""
    if _notify_remote_to_side(request):
        with rls_bypass():
            request.save()
        return None
    to_club = request.to_org
    admission = dict(request.admission)
    data = {
        "person": request.person,
        "entry_date": request.entry_date,
        "club_number": admission.pop("club_number", ""),
        "departments": [],
        **{k: v for k, v in admission.items() if k in services.CONTACT_FIELDS},
    }
    with tenant_context(to_club.pk):
        from organizations.models import Department

        # Die Art gehört dem neuen Verein – erst in dessen Kontext lesbar
        data["member_type"] = MemberType.objects.get(pk=request.member_type_id)
        data["departments"] = list(
            Department.objects.filter(
                organization=to_club, pk__in=admission.get("department_ids", [])
            )
        )
        existing = Membership.objects.filter(organization=to_club, person=request.person).first()
        if existing:
            reenter(existing, request.entry_date, data["member_type"], data_contact(data))
            membership = existing
        else:
            membership = services.admit(to_club, data)
    with rls_bypass():
        request.save()
    return membership


def data_contact(data: dict) -> dict | None:
    contact = {k: data[k] for k in services.CONTACT_FIELDS if data.get(k)}
    return contact or None


# --- Löschfrist ---


def purge_due_date(membership: Membership) -> datetime.date | None:
    """Ab wann die Daten eines ehemaligen Mitglieds gelöscht werden."""
    if membership.purged_at or membership.periods.filter(exit_date__isnull=True).exists():
        return None
    last = membership.periods.order_by("-exit_date").first()
    if last is None or last.exit_date is None:
        return None
    months = PlatformSettings.load().effective_deletion_months()
    return last.exit_date + relativedelta(months=months)


@transaction.atomic
def purge_membership(
    membership: Membership, *, after_deadline: bool = False, listed: bool = False
) -> None:
    """Löscht alles außer dem Minimum: Name, Vorname, Geburtsjahr und die Zeiträume
    (mit Mitgliedsart, für die Dauer). Geburtsdatum und Verbandsnummer werden gekürzt bzw.
    gelöscht, sobald die Person nirgends mehr Mitglied ist.

    Wird nicht für „Rückgängig“ mitgeschrieben; ältere Änderungspakete mit
    Daten der Person werden gelöscht."""
    from changes.purge import forget_person
    from core.change_context import suppress

    from .auskunft import _org_ids

    with suppress():
        _purge_membership(membership, after_deadline)
        # Auch in den Untereinheiten (Gesamtaudit 15.11., PF-17)
        for org_id in _org_ids(membership.organization):
            forget_person(org_id, membership.person_id)
    if not listed:
        # Fachfrage 7 (31.10.b): gilt auch nach dem Einspielen eines älteren Backups
        from . import loeschliste

        loeschliste.note(membership, after_deadline=after_deadline)


def _purge_membership(membership: Membership, after_deadline: bool = False) -> None:
    person = membership.person
    club = membership.organization
    # Person vereinsübergreifend sperren: eine gleichzeitige Aufnahme in einem anderen Verein
    # wartet, bis feststeht, ob die gemeinsamen Daten noch gebraucht werden
    services.lock_person(person.pk)
    DepartmentMembership.objects.filter(membership=membership).delete()
    DepartmentRoleHolder.objects.filter(membership=membership).delete()
    # Ansprechpartner der Organisation und Einträge der Person als Ansprechpartner (J2)
    ContactPerson.objects.filter(membership=membership).delete()
    ContactPerson.objects.filter(organization=club, person=person).delete()
    BillingAddress.objects.filter(membership=membership).delete()
    # Ermäßigung mit Nachweis: Zuordnungen, Nachweise (samt Dateien), Hinweise, Links
    from feeproofs.models import DiscountAssignment, FeeProof, ProofLink, ProofNotice

    for model in (FeeProof, DiscountAssignment, ProofLink, ProofNotice):
        model.objects.filter(membership=membership).delete()
    # Haushalte und Firmen (H1): Zugehörigkeiten; leere Haushalte entfallen
    homes = list(
        HouseholdMember.objects.filter(membership=membership).values_list("household_id", flat=True)
    )
    HouseholdMember.objects.filter(membership=membership).delete()
    # Haushalte ohne Mitglieder entfallen, außer über ihr Mandat wurde schon eingezogen
    Household.objects.filter(pk__in=homes, members__isnull=True).exclude(
        mandates__debits__isnull=False
    ).delete()
    _purge_household_payers(homes)
    from .photos import remove_all

    remove_all(membership)
    membership.photo_consent_at = None
    membership.photo_consent_source = ""
    ContactDetails.objects.filter(person=person, organization=club).delete()
    # Umfragen: Teilnahmen bleiben gezählt, ohne Person
    from surveys.services import forget_membership

    forget_membership(membership)
    # Training: Anwesenheit und Schießbuch entfallen
    from training.services import forget_membership as forget_training

    forget_training(membership)
    # Anmeldungen zu Terminen: bleiben gezählt, ohne Verweis auf die Person
    from registrations.services import forget_membership as forget_registrations

    forget_registrations(membership)
    # Sammelbestellungen: eigene Bestellungen löschen (Rechnungen bleiben in den Finanzen)
    from orders.services import forget_membership as forget_orders

    forget_orders(membership)
    membership.club_number = ""
    membership.purged_at = timezone.now()
    membership.save()
    # Gemeinsame Kontaktdaten nur löschen, wenn die Person sonst nirgends mehr Mitglied ist.
    # Gefragt wird ohne RLS: Der eigene Verein sieht die Mitgliedschaften anderer Vereine
    # nicht und würde sonst Daten kürzen, die dort noch gebraucht werden (Audit 03.11. GA-S01).
    with rls_bypass():
        still_member = (
            Membership.objects.filter(person_id=person.pk, purged_at__isnull=True)
            .exclude(pk=membership.pk)
            .exists()
        )
    if not still_member:
        ContactDetails.objects.filter(person=person).delete()
        if after_deadline:
            # Nur nach Ablauf der Löschfrist; ein Verbund-Widerruf kürzt nur die Kopie hier
            _reduce_identity(person)
    # Personenbezogene Inhalte aus dem Protokoll dieses Vereins und seiner Untereinheiten
    # entfernen (Gesamtaudit 15.11., PF-17)
    from finance.retention import ANON

    from .auskunft import _org_ids

    AuditEntry.objects.filter(organization_id__in=_org_ids(club), person_id=person.pk).update(
        object_repr=ANON, changes={}, cleared=True
    )
    # Erledigte Wechselanfragen: Aufnahmedaten und Freitexte leeren
    TransferRequest.objects.filter(Q(from_org=club) | Q(to_org=club), person=person).exclude(
        status=TransferRequest.Status.PENDING
    ).update(admission={}, message="", response="")
    MembershipPeriod.objects.filter(membership=membership).update(note="")
    _purge_related(membership, person, club)


def _reduce_identity(person) -> None:
    """Gesamtaudit 31.10.b, Frage 6: nach der Löschfrist nur noch das Geburtsjahr und
    keine Verbandsnummer mehr. Name und Zeiträume bleiben für Chronik und Ehrungen."""
    from .models import FederationMember, Person

    with rls_bypass(), transaction.atomic():
        person = Person.objects.select_for_update().get(pk=person.pk)
        if person.birth_date is not None:
            # Organisationen haben kein Geburtsdatum
            person.birth_date = person.birth_date.replace(month=1, day=1)
            person.birth_year_only = True
            person.save(update_fields=["birth_date", "birth_year_only"])
        FederationMember.objects.filter(person_id=person.pk).delete()


# Steht statt des Namens bei Helferdiensten gelöschter Mitglieder
NAME_PURGED = "–"


def _purge_traces(membership: Membership) -> None:
    """Weitere Spuren der Mitgliedschaft (Gesamtaudit 15.11., PF-03, PF-04, PF-18).

    - Online-Antrag: PDF (mit Unterschrift, Erziehungsberechtigten, Mandat) und Angaben
      löschen; Nummer, Daten und Entscheidung bleiben (Fachfrage FF-28 (a)).
    - Rundschreiben: Name, Mail, Anschrift und Platzhalterwerte der Empfängerzeilen leeren;
      Zustellstand bleibt (Zahlen des Rundschreibens).
    - Termine: Bemerkungen der Rückmeldungen leeren; Helferdienste: Name und Telefon.
    """
    from admission.models import Application
    from circulars.models import CircularRecipient
    from events.models import EventResponse
    from helpers.models import ShiftAssignment

    for app in Application.objects.filter(membership=membership):
        if app.pdf:
            app.pdf.delete(save=False)
        data = app.data or {}
        app.data = {k: data[k] for k in ("first_name", "last_name") if data.get(k)}
        app.mandate = {}
        app.guardians = []
        app.signature = {}
        app.data_purged_at = app.data_purged_at or timezone.now()
        app.save()
    update_encrypted(
        CircularRecipient.objects.filter(membership=membership),
        first_name="",
        last_name="",
        email="",
        address="",
        values={},
    )
    EventResponse.objects.filter(membership=membership).update(note="")
    update_encrypted(
        ShiftAssignment.objects.filter(membership=membership), name=NAME_PURGED, phone=""
    )
    _purge_newer_traces(membership)


def _purge_newer_traces(membership: Membership) -> None:
    """Spuren in Noten, Auslagen, Belegung und Pinnwand (Sicherheitsprüfung 29.11.2026, M-14).

    - Noten: Name und Kontakt des Musikers leeren, Musiker inaktiv.
    - Auslagen: persönliche Links sperren; Entwürfe verlieren Name, E-Mail und Bankdaten.
      Eingereichte und ausgezahlte Anträge bleiben (Aufbewahrung nach § 147 AO).
    - Belegung: Notizen der Buchungen für das Mitglied leeren.
    - Pinnwand: Lesestand löschen.
    """
    from bookings.models import Booking
    from expenses.models import ExpenseClaim, ExpenseLink
    from music.models import Musician
    from pinboard.models import NoticeSeen

    update_encrypted(
        Musician.objects.filter(membership=membership),
        name=NAME_PURGED,
        contact="",
        guest_email="",
    )
    Musician.objects.filter(membership=membership).update(active=False)
    ExpenseLink.objects.filter(membership=membership, revoked_at__isnull=True).update(
        revoked_at=timezone.now()
    )
    update_encrypted(
        ExpenseClaim.objects.filter(membership=membership, status=ExpenseClaim.Status.DRAFT),
        name="",
        email="",
        payee={},
    )
    update_encrypted(Booking.objects.filter(member=membership), note="")
    NoticeSeen.objects.filter(membership=membership).delete()


def _purge_household_payers(homes: list[int]) -> None:
    """Zahler eines Haushalts leeren, wenn niemand darin mehr ungelöscht Mitglied ist
    (Gesamtaudit 15.11., PF-16): Name, Anschrift und Mail eines externen Zahlers blieben
    sonst unbefristet. Rechnungen haben eigene Kopien und bleiben; das Mandat am Haushalt
    folgt den Büchern (finance/retention.py)."""
    from billing.models import HouseholdPayer

    for household_id in set(homes):
        others = HouseholdMember.objects.filter(
            household_id=household_id, membership__purged_at__isnull=True
        ).exists()
        if others:
            continue
        update_encrypted(
            HouseholdPayer.objects.filter(household_id=household_id),
            name="",
            attention="",
            street="",
            postal_code="",
            city="",
            email="",
        )
        HouseholdPayer.objects.filter(household_id=household_id).update(
            country="", order_reference="", leitweg_id="", membership=None, partner=None
        )


def _purge_related(membership: Membership, person, club) -> None:
    """Zusatzfelder, Datenänderungen und Zugang dieser Mitgliedschaft (Gesamtaudit A-S03).

    Rechnungen und Buchungen bleiben wegen der Aufbewahrungspflicht unverändert."""
    from customfields.models import FieldValue
    from portal.models import CancellationRequest, ChangeRequest, LoginLink, PortalAccess

    # Zusatzfeldwerte des Vereins und seiner Untereinheiten; Felder übergeordneter
    # Ebenen (z. B. Dachverband) gehören nicht dem Verein und bleiben
    values = FieldValue.objects.filter(person=person).select_related("organization")
    own = [v.pk for v in values if club in v.organization.ancestors()]
    FieldValue.objects.filter(pk__in=own).delete()
    # Qualifikationen und Einsichtsvermerke (z. B. Führungszeugnis) braucht nach dem Austritt
    # niemand mehr
    from qualifications.models import Qualification

    from .auskunft import _org_ids

    org_ids = _org_ids(club)
    Qualification.objects.filter(organization_id__in=org_ids, person=person).delete()
    # Meldungen: Inhalte leeren; offene gelten als erledigt, damit nichts später
    # gelöschte Daten zurückschreibt
    ChangeRequest.objects.filter(membership=membership).update(
        data={}, previous={}, message="", response=""
    )
    ChangeRequest.objects.filter(membership=membership, status=ChangeRequest.Status.PENDING).update(
        status=ChangeRequest.Status.REJECTED, decided_at=timezone.now()
    )
    CancellationRequest.objects.filter(membership=membership).update(message="", response="")
    CancellationRequest.objects.filter(
        membership=membership, status=CancellationRequest.Status.PENDING
    ).update(status=CancellationRequest.Status.REJECTED, decided_at=timezone.now())
    _purge_traces(membership)
    # Zugang sperren: Mitgliederzugang und offene Anmeldelinks dieses Vereins
    # (bei Organisationen die Zugänge aller Ansprechpartner)
    for access in PortalAccess.objects.filter(membership=membership):
        LoginLink.objects.filter(
            user_id=access.user_id, organization=club, used_at__isnull=True
        ).update(used_at=timezone.now())
        access.delete()


# Sitzungssperre der Datenbank für den täglichen Löschlauf (Löschliste und Löschfrist):
# Ein zweiter Lauf (Nachholen nach Neustart, Befehl von Hand) wartet nicht, er endet sofort.
PURGE_LOCK = 0x4855424C4F455343  # "HUBLOESC"


@contextmanager
def purge_lock():
    """True, wenn diese Verbindung den Löschlauf ausführen darf (Gesamtaudit 15.11., PF-10)."""
    from django.db import connection

    with connection.cursor() as cursor:
        cursor.execute("SELECT pg_try_advisory_lock(%s)", [PURGE_LOCK])
        locked = cursor.fetchone()[0]
    try:
        yield locked
    finally:
        if locked:
            with connection.cursor() as cursor:
                cursor.execute("SELECT pg_advisory_unlock(%s)", [PURGE_LOCK])


def due_for_purge(cutoff: datetime.date) -> list[int]:
    """Mitgliedschaften, deren letzter Austritt vor ``cutoff`` liegt, ohne offenen Zeitraum.

    Eine Abfrage mit Gruppierung statt einer je ehemaliger Mitgliedschaft: Bei 10.000
    ehemaligen Mitgliedern lief der Lauf vorher über 70 Minuten (Gesamtaudit 15.11., PF-10).
    """
    from django.db.models import Count, Max

    with rls_bypass():
        return list(
            Membership.objects.filter(purged_at__isnull=True)
            .annotate(
                last_exit=Max("periods__exit_date"),
                open_periods=Count("periods", filter=Q(periods__exit_date__isnull=True)),
            )
            .filter(open_periods=0, last_exit__lt=cutoff)
            .order_by("pk")
            .values_list("pk", flat=True)
        )


def purge_expired(on: datetime.date | None = None) -> int:
    """Hintergrund-Job: alle Mitgliedschaften nach Ablauf der Löschfrist bereinigen.

    Jede Mitgliedschaft in eigener Transaktion: Scheitert eine, laufen die übrigen weiter;
    die gescheiterten meldet eine Alarm-Mail (höchstens einmal am Tag je Stand) und der
    nächste Lauf versucht sie erneut."""
    on = on or today()
    months = PlatformSettings.load().effective_deletion_months()
    cutoff = on - relativedelta(months=months)
    count = 0
    failed: list[int] = []
    for pk in due_for_purge(cutoff):
        try:
            with rls_bypass():
                membership = Membership.objects.select_related("person", "organization").get(pk=pk)
                purge_membership(membership, after_deadline=True)
        except Exception:  # noqa: BLE001 – ein Fehler darf die übrigen Löschungen nicht aufhalten
            logger.exception("Löschfrist: Mitgliedschaft %s nicht bereinigt", pk)
            failed.append(pk)
            continue
        count += 1
    if failed:
        report_failures("Löschfrist", failed)
    return count


def report_failures(what: str, pks: list[int]) -> None:
    """Alarm-Mail zu gescheiterten Löschungen, höchstens einmal am Tag je Stand."""
    import hashlib

    from django.core.cache import cache

    from core.alarm import send_alert

    key = hashlib.sha256(f"{what}:{sorted(pks)}".encode()).hexdigest()[:32]
    if not cache.add(f"loeschlauf-fehler:{key}", 1, 24 * 60 * 60):
        return
    shown = ", ".join(str(pk) for pk in pks[:20]) + (" …" if len(pks) > 20 else "")
    send_alert(
        f"{what}: Löschungen gescheitert",
        [
            f"{len(pks)} Mitgliedschaften ließen sich nicht bereinigen (Kennungen: {shown}).",
            "Die übrigen wurden bereinigt; der nächste Lauf versucht diese erneut.",
            "Einzelheiten im Protokoll des Workers.",
        ],
    )


# --- Namen in Chronik und Ehrungen (Fachfrage FQ12) ---

# Steht statt des Namens in Chronik und Wettbewerben, wenn er auf Wunsch entfernt wurde
NAME_REMOVED = "Name auf Wunsch entfernt"


def _object_everywhere(membership: Membership, orgs: list[int]) -> int:
    """Widerspruch gegen die Namensnennung in allen öffentlichen Ausgaben (Fachfrage FF-25,
    Gesamtaudit 15.11., PF-05): Ranglisten, Preise, Ämter, Chronik.

    Der Name stand weiter in Ergebnislisten und Preisen, solange die Person noch in einem
    anderen Verein Mitglied war (dann bleibt ihr Name an der Person). Deshalb gelten jetzt
    alle Widersprüche der Webseite für diese Mitgliedschaft, alle Einwilligungen enden, und
    die Namenskopien in Wettbewerben (Starter, Stechen, Meldungen, Preise) werden ersetzt.
    Interne Protokolle (Versammlungen, Änderungsprotokoll) bleiben. Rückgabe: Zahl der neu
    eingetragenen Widersprüche (0, wenn schon alles gilt)."""
    from competitions.models import Prize, ShootOffEntry, Starter
    from entries.models import EntryPerson
    from website.models import PublicationConsent
    from website.services import set_entry

    in_orgs = {"organization_id__in": orgs, "membership": membership}
    update_encrypted(Starter.objects.filter(**in_orgs), name=NAME_REMOVED)
    update_encrypted(ShootOffEntry.objects.filter(**in_orgs), name=NAME_REMOVED)
    update_encrypted(EntryPerson.objects.filter(**in_orgs), name=NAME_REMOVED)
    update_encrypted(
        Prize.objects.filter(organization_id__in=orgs, winner__membership=membership),
        winner_name=NAME_REMOVED,
    )
    Source = PublicationConsent.Source
    new = 0
    for category, _ in PublicationConsent.Category.choices:
        objection = category in PublicationConsent.OBJECTION_CATEGORIES
        before, _after = set_entry(membership, category, objection, Source.BOARD, None)
        if objection and not before:
            new += 1
    return new


@transaction.atomic
def erase_history(membership: Membership, *, listed: bool = False) -> dict[str, int]:
    """Namen eines ehemaligen, schon gelöschten Mitglieds auf Wunsch auch aus Chronik,
    Würden, Ehrungen und Wettbewerben dieses Vereins (und seiner Einheiten) entfernen.

    Nach der Löschfrist bleiben Name und Zeiträume für die Vereinsgeschichte (berechtigtes
    Interesse, docs/aufbewahrung.md). Widerspricht die Person, entfernt das hier den Namen;
    Jahre und Würden bleiben als Lücke stehen. Ist die Person in keinem anderen Verein
    erfasst, wird auch ihr Name anonymisiert."""
    from competitions.models import AwardGrant
    from honors.models import Companion, Reign, ReignPhoto
    from honors.photos import _remove_photo
    from qualifications.models import Qualification

    from .auskunft import _org_ids
    from .models import HonoraryTitleAward, Person

    services.lock_person(membership.person_id)
    person = Person.objects.get(pk=membership.person_id)
    with rls_bypass():
        orgs = _org_ids(membership.organization)
        reigns = Reign.objects.filter(organization_id__in=orgs, person=person)
        for photo in ReignPhoto.objects.filter(reign__in=reigns):
            _remove_photo(photo)
        counts = {
            "Würden": update_encrypted(reigns, person=None, name=NAME_REMOVED),
            "Begleitungen": update_encrypted(
                Companion.objects.filter(organization_id__in=orgs, person=person),
                person=None,
                name=NAME_REMOVED,
            ),
            "Ehrungen": HonoraryTitleAward.objects.filter(
                organization_id__in=orgs, person=person
            ).delete()[0],
            "Qualifikationen": Qualification.objects.filter(
                organization_id__in=orgs, person=person
            ).delete()[0],
            "Wettbewerbe": update_encrypted(
                AwardGrant.objects.filter(organization_id__in=orgs, membership=membership),
                membership=None,
                name=NAME_REMOVED,
            ),
        }
        counts["Widersprüche"] = _object_everywhere(membership, orgs)
        elsewhere = (
            Membership.objects.filter(person=person).exclude(organization_id__in=orgs).exists()
        )
        if not elsewhere and person.last_name != NAME_REMOVED:
            person.last_name, person.first_name = NAME_REMOVED, ""
            person.save(update_fields=["last_name", "first_name"])
            counts["Name"] = 1
    if not listed:
        from . import loeschliste

        loeschliste.note_history(membership)
    return counts
