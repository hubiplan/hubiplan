"""Anmeldungen: Preise, freie Plätze, anmelden, abmelden, Rechnung, Zahlungseingang.

Konzept konzepte/veranstaltungen-anmeldung-gebuehr.md, Stufen A1 und A2; Stufe A3: Warteliste
mit Nachrücken, Stornogebühren nach Staffel, Teilabmeldung, Ersatzperson, Absage des Termins
und Verfall unbezahlter Anmeldungen.
"""

from __future__ import annotations

import datetime
from collections.abc import Callable
from dataclasses import dataclass, field
from decimal import Decimal
from typing import NamedTuple

from django.db import connection, transaction
from django.db.models import Q, Sum
from django.utils import timezone
from django.utils.translation import gettext, gettext_noop
from rest_framework.exceptions import ValidationError

from access.modules import module_on as modul_an
from events.models import Event
from members.models import Membership, today

from . import extras as ex
from .course import OPEN_END_DAYS
from .models import (
    CourseLeader,
    Participant,
    PriceOption,
    PriceStep,
    Registration,
    RegistrationSetup,
)

ZERO = Decimal("0.00")
MODULE = "registrations"


def module_on(org) -> bool:
    return modul_an(org, MODULE)


def setup_of(event) -> RegistrationSetup | None:
    try:
        return event.registration_setup
    except RegistrationSetup.DoesNotExist:
        return None


def first_day(setup: RegistrationSetup) -> datetime.date:
    return timezone.localtime(setup.event.starts_at).date()


def age_on(birth: datetime.date, on: datetime.date) -> int:
    return on.year - birth.year - ((on.month, on.day) < (birth.month, birth.day))


# --- Plätze und Preise ---


def _active(qs):
    return qs.filter(
        status=Participant.Status.ACTIVE, registration__status=Registration.Status.REGISTERED
    )


def taken(setup: RegistrationSetup) -> int:
    return _active(Participant.objects.filter(registration__setup=setup)).count()


def taken_for_price(price: PriceOption) -> int:
    return _active(Participant.objects.filter(price=price)).count()


def taken_for_step(step: PriceStep) -> int:
    return _active(Participant.objects.filter(step=step)).count()


def free(setup: RegistrationSetup) -> int | None:
    if setup.capacity is None:
        return None
    return max(0, setup.capacity - taken(setup))


def current_step(
    price: PriceOption, on: datetime.date, extra: dict[int, int] | None = None
) -> PriceStep | None:
    """Die Preisstufe, die heute gilt; ``extra``: in dieser Anmeldung schon vergeben."""
    extra = extra or {}
    for step in price.steps.all():
        if step.until_date is not None and on > step.until_date:
            continue
        if (
            step.until_count is not None
            and taken_for_step(step) + extra.get(step.pk, 0) >= step.until_count
        ):
            continue
        return step
    return None


def state(setup: RegistrationSetup, now: datetime.datetime | None = None) -> str:
    """not_yet | open | closed | full | cancelled"""
    now = now or timezone.now()
    if setup.event.is_cancelled:
        return "cancelled"
    if not setup.is_open or now > setup.closes_at:
        return "closed"
    if setup.opens_at and now < setup.opens_at:
        return "not_yet"
    if setup.capacity is not None and taken(setup) >= setup.capacity:
        return "full"
    return "open"


STATE_LABELS = {
    "not_yet": gettext_noop("Die Anmeldung beginnt am {when}."),
    "open": gettext_noop("Anmeldung möglich bis {when}."),
    "closed": gettext_noop("Die Anmeldung ist geschlossen."),
    "full": gettext_noop("Leider sind alle Plätze vergeben."),
    "cancelled": gettext_noop("Der Termin ist abgesagt."),
}
WAITLIST_LABEL = gettext_noop(
    "Alle Plätze sind vergeben. Neue Anmeldungen kommen bis {when} auf die Warteliste."
)


def can_join(setup: RegistrationSetup, value: str) -> bool:
    """Mitglieder können sich anmelden (offen) oder auf die Warteliste setzen (voll)."""
    return value == "open" or (value == "full" and setup.waitlist)


def state_text(setup: RegistrationSetup, value: str) -> str:
    from core.i18n import datetime_text

    when = setup.opens_at if value == "not_yet" else setup.closes_at
    label = WAITLIST_LABEL if value == "full" and setup.waitlist else STATE_LABELS[value]
    return gettext(label).format(when=datetime_text(when) if when else "")


def step_data(step: PriceStep) -> dict:
    return {
        "id": step.pk,
        "name": step.name,
        "amount": str(step.amount),
        "until_date": step.until_date,
        "until_count": step.until_count,
        "taken": taken_for_step(step),
    }


def price_data(price: PriceOption, on: datetime.date, *, full: bool = False) -> dict:
    step = current_step(price, on)
    steps = list(price.steps.all())
    nxt = None
    if step is not None and step in steps:
        index = steps.index(step)
        nxt = steps[index + 1] if index + 1 < len(steps) else None
    remaining = None
    if step is not None and step.until_count is not None:
        remaining = max(0, step.until_count - taken_for_step(step))
    data = {
        "id": price.pk,
        "name": price.name,
        "name_en": price.name_en,
        "applies": price.applies,
        "age_from": price.age_from,
        "age_to": price.age_to,
        "capacity": price.capacity,
        "free": (
            max(0, price.capacity - taken_for_price(price)) if price.capacity is not None else None
        ),
        "vat_rate": str(price.vat_rate) if price.vat_rate is not None else None,
        "is_active": price.is_active,
        "current": (
            {
                "id": step.pk,
                "name": step.name,
                "amount": str(step.amount),
                "until_date": step.until_date,
                "remaining": remaining,
            }
            if step
            else None
        ),
        "next": (
            {"name": nxt.name, "amount": str(nxt.amount), "until_date": nxt.until_date}
            if nxt
            else None
        ),
    }
    if full:
        data["steps"] = [step_data(s) for s in steps]
        data["taken"] = taken_for_price(price)
    return data


def _public_url(setup: RegistrationSetup) -> str | None:
    from .public import form_url

    return form_url(setup)


def offer_data(setup: RegistrationSetup, *, full: bool = False) -> dict:
    on = timezone.localdate()
    value = state(setup)
    booked = ex.counts(setup)
    prices = setup.prices.prefetch_related("steps")
    if not full:
        prices = prices.filter(is_active=True)
    return {
        "id": setup.pk,
        "state": value,
        "state_text": state_text(setup, value),
        "opens_at": setup.opens_at,
        "closes_at": setup.closes_at,
        "is_open": setup.is_open,
        "capacity": setup.capacity,
        "free": free(setup),
        "taken": taken(setup),
        "max_persons": setup.max_persons,
        "guests_allowed": setup.guests_allowed,
        "due_days": setup.due_days,
        "category": setup.category_id,
        "terms": setup.terms,
        "waitlist": setup.waitlist,
        "waiting": waiting_count(setup),
        "substitute_allowed": setup.substitute_allowed,
        "cancel_rules": rules_of(setup),
        "cancel_fee_fixed": str(setup.cancel_fee_fixed) if setup.cancel_fee_fixed else None,
        "expire_unpaid_days": setup.expire_unpaid_days,
        "prices": [price_data(p, on, full=full) for p in prices],
        "catering": setup.catering,
        "minors": setup.minors,
        "public": setup.public,
        "club_registration": setup.club_registration,
        "public_url": _public_url(setup) if full else None,
        "health_allowed": ex.health_allowed(setup),
        "addons": [
            ex.addon_data(a, booked, full=full)
            for a in (
                setup.addons.prefetch_related("choices")
                if full
                else setup.addons.filter(is_active=True).prefetch_related("choices")
            )
        ],
        "questions": [
            ex.question_data(q)
            for q in (setup.questions.all() if full else ex.active_questions(setup))
        ],
    }


def waiting_count(setup: RegistrationSetup) -> int:
    return Participant.objects.filter(
        registration__setup=setup,
        registration__status=Registration.Status.WAITING,
        status=Participant.Status.ACTIVE,
    ).count()


def waitlist_position(reg: Registration) -> int | None:
    if reg.status != Registration.Status.WAITING:
        return None
    before = Registration.objects.filter(
        setup_id=reg.setup_id, status=Registration.Status.WAITING
    ).filter(Q(created_at__lt=reg.created_at) | Q(created_at=reg.created_at, pk__lt=reg.pk))
    return before.count() + 1


# --- Wer gehört zur Familie ---


def family_of(membership: Membership) -> list[Membership]:
    """Aktuelle Mitglieder der Familienhaushalte des Mitglieds (ohne es selbst)."""
    from members.households import current_links
    from members.models import Household

    homes = list(
        current_links([membership.pk], kind=Household.Kind.FAMILY).values_list(
            "household_id", flat=True
        )
    )
    if not homes:
        return []
    from members.models import HouseholdMember

    on = today()
    ids = (
        HouseholdMember.objects.filter(household_id__in=homes, valid_from__lte=on)
        .filter(Q(valid_until__isnull=True) | Q(valid_until__gte=on))
        .exclude(membership_id=membership.pk)
        .values_list("membership_id", flat=True)
    )
    return list(
        Membership.objects.filter(pk__in=list(ids), purged_at__isnull=True)
        .select_related("person")
        .order_by("pk")
    )


def registered_memberships(setup: RegistrationSetup) -> set[int]:
    """Mitglieder, die angemeldet sind oder auf der Warteliste stehen."""
    return set(
        Participant.objects.filter(
            registration__setup=setup,
            membership__isnull=False,
            status=Participant.Status.ACTIVE,
            registration__status__in=[
                Registration.Status.REGISTERED,
                Registration.Status.WAITING,
            ],
        ).values_list("membership_id", flat=True)
    )


# --- Anmelden ---


@dataclass
class PersonInput:
    membership: Membership | None
    name: str
    birth_date: datetime.date | None
    price: PriceOption
    extras: ex.Extras = field(default_factory=ex.Extras)
    # Sammelanmeldung (A8): Mitgliedschaft im meldenden Verein
    club_member_id: int | None = None

    @property
    def is_member(self) -> bool:
        return self.membership is not None or self.club_member_id is not None


def _lock_setup(setup: RegistrationSetup) -> None:
    RegistrationSetup.objects.select_for_update().filter(pk=setup.pk).values_list("pk").first()


def next_number(org_id: int, year: int) -> int:
    with connection.cursor() as cursor:
        # eigener Sperrschlüssel, getrennt von Rechnungs- und Buchungsnummern
        cursor.execute("SELECT pg_advisory_xact_lock(%s, %s)", [org_id, 300000 + year])
    last = (
        Registration.objects.filter(organization_id=org_id, year=year)
        .order_by("-number")
        .values_list("number", flat=True)
        .first()
    )
    return (last or 0) + 1


# Sammelanmeldung eines Vereins (A8): mehr Personen als bei einer Familie
MAX_CLUB_PERSONS = 60


def registered_club_members(setup: RegistrationSetup, club) -> set[int]:
    """Schon angemeldete Mitglieder eines Vereins (Kennungen im Datenbereich des Vereins)."""
    return set(
        Participant.objects.filter(
            registration__setup=setup,
            registration__club=club,
            club_member_id__isnull=False,
            status=Participant.Status.ACTIVE,
            registration__status__in=[
                Registration.Status.REGISTERED,
                Registration.Status.WAITING,
            ],
        ).values_list("club_member_id", flat=True)
    )


def _check_person(setup, person: PersonInput, start: datetime.date, board: bool) -> None:
    price = person.price
    if price.setup_id != setup.pk or (not price.is_active and not board):
        raise ValidationError(gettext("Bitte einen gültigen Tarif wählen."))
    if price.applies == PriceOption.Applies.MEMBERS and not person.is_member:
        raise ValidationError(
            gettext("Den Tarif „{price}“ gibt es nur für Mitglieder.").format(price=price.name)
        )
    if price.applies == PriceOption.Applies.GUESTS and person.is_member:
        raise ValidationError(
            gettext("Den Tarif „{price}“ gibt es nur für Gäste.").format(price=price.name)
        )
    if price.age_from is None and price.age_to is None:
        return
    birth = person.birth_date
    if birth is None and person.membership is not None:
        birth = person.membership.person.birth_date
    if birth is None:
        if board:
            return
        raise ValidationError(
            gettext("Für den Tarif „{price}“ brauchen wir das Geburtsdatum von {name}.").format(
                price=price.name, name=person.name
            )
        )
    age = age_on(birth, start)
    if (price.age_from is not None and age < price.age_from) or (
        price.age_to is not None and age > price.age_to
    ):
        raise ValidationError(
            gettext("{name} passt nicht in den Tarif „{price}“ (Alter {age}).").format(
                name=person.name, price=price.name, age=age
            )
        )


@transaction.atomic
def _pruefe_rahmen(setup, persons, board, name, terms_accepted, club) -> None:
    """Anmeldung offen, Zahl der Personen, Bedingungen und Name der Anmeldung"""
    value = state(setup)
    if value == "cancelled":
        raise ValidationError(gettext("Der Termin ist abgesagt."))
    if not board and not can_join(setup, value):
        raise ValidationError(state_text(setup, value))
    if not persons:
        raise ValidationError(gettext("Bitte mindestens eine Person anmelden."))
    limit = MAX_CLUB_PERSONS if club is not None else setup.max_persons
    if club is not None and not setup.club_registration:
        raise ValidationError(gettext("Zu diesem Termin melden die Vereine nicht gesammelt an."))
    if len(persons) > limit:
        raise ValidationError(gettext("Höchstens {n} Personen je Anmeldung.").format(n=limit))
    if setup.terms and not board and not terms_accepted:
        raise ValidationError(gettext("Bitte die Teilnahmebedingungen bestätigen."))
    if not name.strip():
        raise ValidationError(gettext("Bitte den Namen angeben."))


def _pruefe_personen(setup, persons, board, source, start, club) -> None:
    """Jede Person höchstens einmal, Gäste nur wo erlaubt, Angaben je Person"""
    already = registered_memberships(setup)
    club_already = registered_club_members(setup, club) if club is not None else set()
    club_seen: set[int] = set()
    seen: set[int] = set()
    for person in persons:
        if not person.name.strip():
            raise ValidationError(gettext("Bitte für jede Person den Namen angeben."))
        if person.membership is not None:
            if person.membership.pk in already or person.membership.pk in seen:
                raise ValidationError(
                    gettext("{name} ist schon angemeldet.").format(name=person.name)
                )
            seen.add(person.membership.pk)
        elif person.club_member_id is not None:
            if person.club_member_id in club_already or person.club_member_id in club_seen:
                raise ValidationError(
                    gettext("{name} ist schon angemeldet.").format(name=person.name)
                )
            club_seen.add(person.club_member_id)
        elif not setup.guests_allowed and not board and source != Registration.Source.PUBLIC:
            raise ValidationError(gettext("Zu diesem Termin können keine Gäste angemeldet werden."))
        _check_person(setup, person, start, board)


class _Zusaetze(NamedTuple):
    """Geprüfte Zusatzleistungen und Antworten; ``planned`` je Person, zuletzt die der
    Anmeldung selbst (Index ``None``)"""

    planned: list[tuple[int | None, list]]
    person_answers: list[dict]
    guardians: list[list[dict]]
    healths: list[str]
    reg_answers: dict


def _pruefe_zusaetze(setup, persons, board, start, extras, health_consent) -> _Zusaetze:
    """Zusatzleistungen, Fragen, Gesundheitsangaben und Erziehungsberechtigte"""
    reg_extras = extras or ex.Extras()
    addons = ex.active_addons(setup)
    questions = ex.active_questions(setup)
    health_on = any(q.kind == ex.Question.Kind.HEALTH for q in questions)
    planned: list[tuple[int | None, list]] = []
    person_answers: list[dict] = []
    guardians: list[list[dict]] = []
    healths: list[str] = []
    for index, person in enumerate(persons):
        who = gettext(" für {name}").format(name=person.name.strip())
        planned.append(
            (index, ex.clean_addons(addons, person.extras.addons, ex.Per.PERSON, who, board))
        )
        person_answers.append(
            ex.clean_answers(questions, person.extras.answers, ex.Per.PERSON, who, board)
        )
        healths.append(person.extras.health.strip()[: ex.MAX_ANSWER] if health_on else "")
        birth = person.birth_date
        if birth is None and person.membership is not None:
            birth = person.membership.person.birth_date
        if setup.minors and birth is None and not board:
            raise ValidationError(
                gettext("Bitte das Geburtsdatum von {name} angeben.").format(name=person.name)
            )
        guardians.append(
            ex.clean_guardians(person.extras.guardians, person.name.strip(), board)
            if ex.needs_guardian(setup, birth, start)
            else []
        )
    planned.append(
        (None, ex.clean_addons(addons, reg_extras.addons, ex.Per.REGISTRATION, "", board))
    )
    reg_answers = ex.clean_answers(questions, reg_extras.answers, ex.Per.REGISTRATION, "", board)
    if any(healths) and not health_consent:
        raise ValidationError(
            gettext(
                "Bitte der Verarbeitung der Angaben zu Allergien und Unverträglichkeiten "
                "zustimmen oder das Feld leer lassen."
            )
        )
    return _Zusaetze(planned, person_answers, guardians, healths, reg_answers)


def _warteliste_noetig(setup, persons) -> bool:
    """Über der Platzgrenze (gesamt oder je Tarif): Warteliste, wenn eingeschaltet, sonst
    abweisen"""
    waiting = False
    if setup.capacity is not None and taken(setup) + len(persons) > setup.capacity:
        left = max(0, setup.capacity - taken(setup))
        if setup.waitlist:
            waiting = True
        else:
            raise ValidationError(
                gettext("Leider sind alle Plätze vergeben.")
                if left == 0
                else gettext("Es sind nur noch {n} Plätze frei.").format(n=left)
            )
    by_price: dict[int, int] = {}
    for person in persons:
        by_price[person.price.pk] = by_price.get(person.price.pk, 0) + 1
    for person in persons:
        price = person.price
        if price.capacity is not None and taken_for_price(price) + by_price[price.pk] > (
            price.capacity
        ):
            if setup.waitlist:
                waiting = True
                continue
            raise ValidationError(
                gettext("Im Tarif „{price}“ sind nicht mehr genug Plätze frei.").format(
                    price=price.name
                )
            )
    return waiting


def register(
    setup: RegistrationSetup,
    persons: list[PersonInput],
    *,
    booker: Membership | None,
    name: str,
    email: str,
    phone: str = "",
    address: str = "",
    note: str = "",
    source: str,
    user=None,
    terms_accepted: bool = False,
    extras: ex.Extras | None = None,
    health_consent: bool = False,
    check_only: bool = False,
    access_nonce: str = "",
    club=None,
) -> Registration | None:
    """Verbindlich anmelden. Prüft Plätze unter Sperre, hält die Preise fest, stellt die
    Rechnung aus und schickt die Anmeldebestätigung (nach dem Speichern).

    ``check_only``: nur prüfen und nichts anlegen (öffentliches Formular vor der Bestätigung
    der E-Mail-Adresse); gibt dann ``None`` zurück."""
    _lock_setup(setup)
    setup.refresh_from_db()
    board = source == Registration.Source.BOARD
    _pruefe_rahmen(setup, persons, board, name, terms_accepted, club)
    start = first_day(setup)
    _pruefe_personen(setup, persons, board, source, start, club)
    z = _pruefe_zusaetze(setup, persons, board, start, extras, health_consent)
    ex.check_capacity([c for _i, chosen in z.planned for c in chosen])
    waiting = _warteliste_noetig(setup, persons)
    if check_only:
        return None
    now = timezone.now()
    org = setup.organization
    year = timezone.localdate().year
    reg = Registration.objects.create(
        setup=setup,
        year=year,
        number=next_number(org.pk, year),
        membership=booker,
        name=name.strip()[:200],
        email=email.strip()[:254],
        phone=phone.strip()[:50],
        address=address.strip()[:1000],
        note=note.strip()[:500],
        language=_language(org),
        source=source,
        status=Registration.Status.WAITING if waiting else Registration.Status.REGISTERED,
        terms_accepted_at=now if terms_accepted else None,
        answers=z.reg_answers,
        health_consent_at=now if any(z.healths) else None,
        access_nonce=access_nonce,
        club=club,
        created_by=user,
    )
    on = timezone.localdate()
    extra: dict[int, int] = {}
    total = ZERO
    for index, person in enumerate(persons):
        price = person.price
        step = current_step(price, on, extra)
        if step is None:
            raise ValidationError(
                gettext("Der Tarif „{price}“ ist nicht mehr buchbar.").format(price=price.name)
            )
        extra[step.pk] = extra.get(step.pk, 0) + 1
        label = price.name if not step.name else f"{price.name} – {step.name}"
        participant = Participant.objects.create(
            registration=reg,
            membership=person.membership,
            club_member_id=person.club_member_id,
            name=person.name.strip()[:200],
            birth_date=person.birth_date,
            price=price,
            step=step,
            price_name=label[:170],
            amount=step.amount,
            position=index,
            answers=z.person_answers[index],
            health=z.healths[index],
            guardians=z.guardians[index],
        )
        total += step.amount
        for choice in z.planned[index][1]:
            total += ex.book(reg, participant, choice).amount
    for choice in z.planned[-1][1]:
        total += ex.book(reg, None, choice).amount
    reg.total = total
    reg.save(update_fields=["total", "updated_at"])
    from . import notify

    pk = reg.pk
    if waiting:
        # Warteliste: keine Rechnung, bis ein Platz frei wird
        transaction.on_commit(lambda: notify.waitlisted(pk))
        return reg
    if total > 0:
        if not modul_an(org, "billing"):
            # Anmeldungen gehen auch ohne Beiträge, Gebühren aber nur mit Rechnung
            raise ValidationError(
                gettext(
                    "Anmeldungen mit Gebühr sind gerade nicht möglich. Bitte wende dich an den "
                    "Verein."
                )
            )
        reg.invoice = create_invoice(reg, user)
        reg.save(update_fields=["invoice", "updated_at"])
    transaction.on_commit(lambda: notify.confirmation(pk))
    transaction.on_commit(lambda: _latecomer(pk))
    return reg


# Wer auf eine neue Anmeldung reagiert (Rundschreiben: Infoschreiben an Nachzügler, A5);
# Anmeldung in der apps.py des höheren Bereichs
_on_registered: dict[str, Callable] = {}


def register_on_registered(name: str, fn: Callable) -> None:
    """``fn(registration_id)`` läuft nach dem Commit einer neuen Anmeldung."""
    _on_registered[name] = fn


def _latecomer(pk: int) -> None:
    """Spätere Anmeldung: schon verschickte Infoschreiben mitschicken (A5)."""
    for fn in _on_registered.values():
        fn(pk)


def _language(org) -> str:
    from core.i18n import org_language

    return org_language(org)


def payment_category(setup: RegistrationSetup):
    from billing.services import settings_for

    return setup.category or settings_for(setup.organization).category


def due_date(setup: RegistrationSetup, on: datetime.date) -> datetime.date:
    due = on + datetime.timedelta(days=setup.due_days)
    last = first_day(setup) - datetime.timedelta(days=1)
    return max(on, min(due, last))


def create_invoice(reg: Registration, user=None, fee: Decimal = ZERO):
    """Rechnung über die Teilnahmegebühr der aktiven Personen (und eine Stornogebühr),
    gleich festgeschrieben."""
    from billing import services as billing
    from billing.models import Invoice, InvoiceLine

    setup = reg.setup
    event = setup.event
    org = reg.organization
    on = timezone.localdate()
    if reg.club_id is not None:
        # Sammelanmeldung: eine Rechnung an den Verein (Dachverband an Verein)
        kind = Invoice.Recipient.CLUB
        recipient = billing.club_recipient(reg.club)
    elif reg.membership_id is not None:
        kind = Invoice.Recipient.MEMBER
        recipient = billing.member_recipient(org, reg.membership)
    else:
        kind = Invoice.Recipient.REGISTRATION
        recipient = {
            "recipient_name": reg.name,
            "recipient_address": reg.address,
            "recipient_email": reg.email,
        }
    invoice = Invoice.objects.create(
        organization=org,
        recipient_kind=kind,
        membership=reg.membership if kind == Invoice.Recipient.MEMBER else None,
        club=reg.club if kind == Invoice.Recipient.CLUB else None,
        project=event.project,
        payment_category=setup.category,
        date=on,
        due_date=due_date(setup, on),
        subject=(
            gettext("Stornogebühr {title}")
            if fee > 0 and not reg.total
            else gettext("Teilnahmegebühr {title}")
        ).format(title=event.title)[:200],
        note=gettext("Anmeldung {number}. Bitte bei der Überweisung die Rechnungsnummer angeben.")
        .format(number=reg.display_number)
        .strip(),
        created_by=user,
        **recipient,
    )
    rows = (
        reg.participants.filter(status=Participant.Status.ACTIVE)
        .select_related("price")
        .prefetch_related("bookings")
    )
    index = 0

    def line(text: str, detail: str, amount, vat_rate) -> None:
        nonlocal index
        index += 1
        InvoiceLine.objects.create(
            organization=org,
            invoice=invoice,
            position=index,
            text=text[:200],
            detail=detail[:200],
            amount=amount,
            vat_rate=vat_rate or None,
        )

    for p in rows:
        if p.amount > 0:
            line(f"{event.title}: {p.price_name}", p.name, p.amount, p.price.vat_rate)
        for b in p.bookings.all():
            if b.amount > 0:
                line(f"{event.title}: {b.name}", p.name, b.amount, b.vat_rate)
    if reg.status != Registration.Status.CANCELLED:
        for b in ex.registration_bookings(reg):
            if b.amount > 0:
                line(f"{event.title}: {b.name}", reg.display_number, b.amount, b.vat_rate)
    if fee > 0:
        InvoiceLine.objects.create(
            organization=org,
            invoice=invoice,
            position=index + 1,
            text=gettext("Stornogebühr {title}").format(title=event.title)[:200],
            detail=gettext("Anmeldung {number}").format(number=reg.display_number)[:200],
            amount=fee,
        )
    billing.finalize(invoice)
    return invoice


# --- Abmelden, Stornogebühr, Warteliste (Stufe A3) ---

# Nachgerückt: so lange kostenfrei abmelden (Fachfrage F7)
FREE_AFTER_MOVE_UP = datetime.timedelta(hours=48)
MAX_RULES = 6


def rules_of(setup: RegistrationSetup) -> list[dict]:
    """Stornostaffel, größte Frist zuerst: „weniger als {days} Tage vorher: {percent} %“."""
    rules = []
    for rule in setup.cancel_rules or []:
        try:
            days, percent = int(rule["days"]), int(rule["percent"])
        except (KeyError, TypeError, ValueError):
            continue
        rules.append({"days": days, "percent": max(0, min(100, percent))})
    return sorted(rules, key=lambda r: -r["days"])


def fee_percent(setup: RegistrationSetup, on: datetime.date | None = None) -> int:
    left = (first_day(setup) - (on or timezone.localdate())).days
    hits = [r for r in rules_of(setup) if left < r["days"]]
    return min(hits, key=lambda r: r["days"])["percent"] if hits else 0


@dataclass
class FeeQuote:
    base: Decimal
    percent: int
    fee: Decimal
    # warum kostenfrei: "" (Regel), "waitlist", "moved_up", "event_cancelled", "waived"
    free_reason: str = ""

    def data(self) -> dict:
        return {
            "base": str(self.base),
            "percent": self.percent,
            "fee": str(self.fee),
            "free_reason": self.free_reason,
        }


def fee_quote(
    reg: Registration,
    participants: list[Participant] | None = None,
    now: datetime.datetime | None = None,
) -> FeeQuote:
    """Stornogebühr für die genannten (sonst alle aktiven) Personen einer Anmeldung.

    Prozent nach der Staffel vom Betrag der Personen; die Bearbeitungsgebühr kommt dazu, sobald
    eine Stufe greift (ohne Staffel bei jeder Abmeldung). Nie mehr als der Betrag selbst."""
    now = now or timezone.now()
    setup = reg.setup
    active = list(reg.participants.filter(status=Participant.Status.ACTIVE))
    if participants is None:
        participants = active
    base = sum((ex.person_total(p) for p in participants), ZERO)
    if {p.pk for p in participants} >= {p.pk for p in active}:
        base += ex.booking_total(reg)
    reason = ""
    if setup.event.is_cancelled:
        reason = "event_cancelled"
    elif reg.status == Registration.Status.WAITING:
        reason = "waitlist"
    elif reg.free_cancel_until and now <= reg.free_cancel_until:
        reason = "moved_up"
    if reason or base <= 0:
        return FeeQuote(base, 0, ZERO, reason)
    rules = rules_of(setup)
    percent = fee_percent(setup, timezone.localdate(now))
    fee = (base * percent / Decimal(100)).quantize(Decimal("0.01"))
    if setup.cancel_fee_fixed and (percent > 0 or not rules):
        fee += setup.cancel_fee_fixed
    return FeeQuote(base, percent, min(fee, base))


def member_can_cancel(setup: RegistrationSetup) -> bool:
    """Mitglieder melden sich selbst bis zum Anmeldeschluss ab."""
    return not setup.event.is_cancelled and timezone.now() <= setup.closes_at


def member_may_cancel(reg: Registration, now: datetime.datetime | None = None) -> bool:
    """Darf das Mitglied diese Anmeldung selbst abmelden? Warteliste bis zum Beginn,
    Nachgerückte in ihren 48 Stunden, sonst bis zum Anmeldeschluss."""
    now = now or timezone.now()
    setup = reg.setup
    if setup.event.is_cancelled or reg.status == Registration.Status.CANCELLED:
        return False
    if reg.status == Registration.Status.WAITING:
        return now < setup.event.starts_at
    if reg.free_cancel_until and now <= reg.free_cancel_until:
        return True
    return now <= setup.closes_at


def member_may_substitute(reg: Registration, now: datetime.datetime | None = None) -> bool:
    now = now or timezone.now()
    setup = reg.setup
    return (
        setup.substitute_allowed
        and not setup.event.is_cancelled
        and reg.status != Registration.Status.CANCELLED
        and now < setup.event.starts_at
    )


def _billing():
    from billing import services as billing

    return billing


@transaction.atomic
def cancel(
    reg: Registration,
    *,
    user=None,
    reason: str = "",
    by_member: bool = False,
    participants: list[int] | None = None,
    waive: bool = False,
    notice: str = "",
) -> Registration:
    """Ganz oder für einzelne Personen abmelden.

    Die Rechnung wird storniert; bleiben Personen übrig oder fällt eine Stornogebühr an, kommt
    eine neue Rechnung (Personen und Gebühr). Ein Guthaben aus Zahlungen wird damit verrechnet,
    wenn es passt, sonst ist es zu erstatten. Wird der Platz von der Warteliste neu vergeben,
    entfällt die Gebühr (F8). ``notice``: "" (Abmeldung), "event", "expired", "no_place"."""
    _lock_setup(reg.setup)
    Registration.objects.select_for_update().filter(pk=reg.pk).values_list("pk").first()
    reg.refresh_from_db()
    setup = reg.setup
    if reg.status == Registration.Status.CANCELLED:
        raise ValidationError(gettext("Die Anmeldung ist schon abgemeldet."))
    if by_member and not member_may_cancel(reg):
        raise ValidationError(
            gettext(
                "Abmelden ist nur bis zum Anmeldeschluss möglich. Bitte wende dich an den Verein."
            )
        )
    active = list(reg.participants.filter(status=Participant.Status.ACTIVE))
    if participants is None:
        chosen = active
    else:
        ids = set(participants)
        chosen = [p for p in active if p.pk in ids]
        if not chosen or len(chosen) != len(ids):
            raise ValidationError(gettext("Bitte die Personen wählen, die abgemeldet werden."))
    whole = len(chosen) == len(active)
    was_waiting = reg.status == Registration.Status.WAITING
    quote = fee_quote(reg, chosen)
    if waive and quote.fee > 0:
        quote = FeeQuote(quote.base, 0, ZERO, "waived")
    now = timezone.now()
    Participant.objects.filter(pk__in=[p.pk for p in chosen]).update(
        status=Participant.Status.CANCELLED, cancelled_at=now
    )
    reg.total = sum((ex.person_total(p) for p in active if p not in chosen), ZERO)
    if not whole:
        reg.total += ex.booking_total(reg)
    fields = ["total", "updated_at"]
    if whole:
        reg.status = Registration.Status.CANCELLED
        reg.cancelled_at = now
        reg.cancel_reason = reason.strip()[:300]
        fields += ["status", "cancelled_at", "cancel_reason"]
    reg.save(update_fields=fields)
    # Platz frei: Warteliste rückt nach, dann entfällt die Gebühr
    moved = [] if was_waiting else move_up(setup, user)
    if moved and setup.capacity is not None and quote.fee > 0:
        quote = FeeQuote(quote.base, 0, ZERO, "replaced")
    old = reg.invoice
    new = None
    if not was_waiting and old is not None and old.status in ("open", "paid"):
        billing = _billing()
        billing.cancel(
            old,
            reason or gettext("Abmeldung {number}").format(number=reg.display_number),
            user,
        )
        old.refresh_from_db()
    if not was_waiting and (quote.fee > 0 or (not whole and reg.total > 0 and old is not None)):
        new = create_invoice(reg, user, fee=quote.fee)
        if not whole:
            reg.invoice = new
        if quote.fee > 0:
            reg.fee_invoice = new
            reg.cancel_fee += quote.fee
        reg.save(update_fields=["invoice", "fee_invoice", "cancel_fee", "updated_at"])
        if old is not None and old.status == "cancelled" and 0 < old.paid <= new.total:
            # Schon gezahlt: mit der neuen Rechnung verrechnen
            _billing().apply_credit(old, new)
    from . import notify

    pk, fee = reg.pk, str(quote.fee)
    old_pk = old.pk if old is not None and not was_waiting else None
    names = [p.name for p in chosen]
    transaction.on_commit(
        lambda: notify.cancellation(
            pk,
            notice=notice,
            names=None if whole else names,
            new_invoice=new.pk if new else None,
            fee=fee,
            old_invoice=old_pk,
        )
    )
    return reg


@transaction.atomic
def move_up(setup: RegistrationSetup, user=None) -> list[Registration]:
    """Freie Plätze an die Warteliste geben, in der Reihenfolge der Anmeldung. Passt eine
    Anmeldung mit mehreren Personen nicht, kommt die nächste dran; sie bleibt stehen."""
    if not setup.waitlist or setup.event.is_cancelled or timezone.now() >= setup.event.starts_at:
        return []
    moved = []
    waiting = Registration.objects.filter(setup=setup, status=Registration.Status.WAITING)
    for reg in waiting.order_by("created_at", "pk"):
        persons = list(reg.participants.filter(status=Participant.Status.ACTIVE))
        if not persons:
            continue
        if setup.capacity is not None and taken(setup) + len(persons) > setup.capacity:
            continue
        counts: dict[int, int] = {}
        for p in persons:
            counts[p.price_id] = counts.get(p.price_id, 0) + 1
        prices = {p.pk: p for p in setup.prices.filter(pk__in=counts)}
        if any(
            prices[pid].capacity is not None
            and taken_for_price(prices[pid]) + n > prices[pid].capacity
            for pid, n in counts.items()
        ):
            continue
        now = timezone.now()
        reg.status = Registration.Status.REGISTERED
        reg.moved_up_at = now
        reg.free_cancel_until = min(now + FREE_AFTER_MOVE_UP, setup.event.starts_at)
        reg.save(update_fields=["status", "moved_up_at", "free_cancel_until", "updated_at"])
        if reg.total > 0:
            reg.invoice = create_invoice(reg, user)
            reg.save(update_fields=["invoice", "updated_at"])
        from . import notify

        pk = reg.pk
        transaction.on_commit(lambda pk=pk: notify.moved_up(pk))
        transaction.on_commit(lambda pk=pk: _latecomer(pk))
        moved.append(reg)
    return moved


def event_cancelled(event, user=None) -> int:
    """Termin abgesagt: alle Anmeldungen und die Warteliste aufheben, ohne Gebühr."""
    setup = setup_of(event)
    if setup is None:
        return 0
    done = 0
    rows = Registration.objects.filter(
        setup=setup,
        status__in=[Registration.Status.REGISTERED, Registration.Status.WAITING],
    )
    for reg in rows.order_by("pk"):
        cancel(
            reg, user=user, reason=gettext("Absage der Veranstaltung"), waive=True, notice="event"
        )
        done += 1
    return done


@transaction.atomic
def substitute(
    p: Participant,
    *,
    name: str,
    membership: Membership | None = None,
    birth_date: datetime.date | None = None,
    user=None,
    by_member: bool = False,
    guardians: list | None = None,
) -> str:
    """Ersatzperson: Statt ``p`` kommt jemand anderes, zum selben Tarif und Preis. Die
    Rechnung bleibt. Gibt den bisherigen Namen zurück."""
    reg = p.registration
    setup = reg.setup
    _lock_setup(setup)
    p.refresh_from_db()
    if p.status != Participant.Status.ACTIVE or reg.status == Registration.Status.CANCELLED:
        raise ValidationError(gettext("Diese Person ist nicht mehr angemeldet."))
    if timezone.now() >= setup.event.starts_at:
        raise ValidationError(gettext("Der Termin hat schon begonnen."))
    if by_member and not setup.substitute_allowed:
        raise ValidationError(
            gettext(
                "Eine Ersatzperson ist bei diesem Termin nicht vorgesehen. Bitte wende dich an "
                "den Verein."
            )
        )
    name = (membership.person.display_name if membership else name).strip()
    if not name:
        raise ValidationError(gettext("Bitte für jede Person den Namen angeben."))
    if membership is not None and (
        membership.pk != p.membership_id and membership.pk in registered_memberships(setup)
    ):
        raise ValidationError(gettext("{name} ist schon angemeldet.").format(name=name))
    if membership is None and not setup.guests_allowed and by_member:
        raise ValidationError(gettext("Zu diesem Termin können keine Gäste angemeldet werden."))
    _check_person(
        setup, PersonInput(membership, name, birth_date, p.price), first_day(setup), not by_member
    )
    birth = birth_date or (membership.person.birth_date if membership else None)
    if setup.minors and birth is None and by_member:
        raise ValidationError(
            gettext("Bitte das Geburtsdatum von {name} angeben.").format(name=name)
        )
    old = p.name
    p.membership = membership
    p.name = name[:200]
    p.birth_date = birth_date
    # Angaben der bisherigen Person gelten nicht für die neue
    p.health = ""
    p.guardians = (
        ex.clean_guardians(guardians or [], name, not by_member)
        if ex.needs_guardian(setup, birth, first_day(setup))
        else []
    )
    p.save(update_fields=["membership", "name", "birth_date", "health", "guardians"])
    return old


def expire_due(now: datetime.datetime | None = None) -> int:
    """Unbezahlte Anmeldungen verfallen lassen (Schalter je Termin, Vorgabe aus): ab
    ``expire_unpaid_days`` Tagen vor Beginn, wenn noch nichts gezahlt ist."""
    from core.tenancy import rls_bypass

    now = now or timezone.now()
    on = timezone.localdate(now)
    done = 0
    with rls_bypass():
        setups = RegistrationSetup.objects.filter(
            expire_unpaid_days__isnull=False,
            event__is_cancelled=False,
            event__starts_at__gt=now,
        ).select_related("event", "organization")
        for setup in setups:
            if on < first_day(setup) - datetime.timedelta(days=setup.expire_unpaid_days):
                continue
            rows = (
                Registration.objects.filter(
                    setup=setup,
                    status=Registration.Status.REGISTERED,
                    invoice__status="open",
                    invoice__paid=0,
                )
                .filter(Q(free_cancel_until__isnull=True) | Q(free_cancel_until__lt=now))
                .order_by("pk")
            )
            for reg in rows:
                cancel(
                    reg,
                    reason=gettext("Teilnahmegebühr nicht bezahlt"),
                    waive=True,
                    notice="expired",
                )
                done += 1
    return done


def close_waitlists(now: datetime.datetime | None = None) -> int:
    """Mit Beginn endet die Warteliste: wer noch wartet, bekommt Bescheid."""
    from core.tenancy import rls_bypass

    now = now or timezone.now()
    done = 0
    with rls_bypass():
        rows = Registration.objects.filter(
            status=Registration.Status.WAITING, setup__event__starts_at__lte=now
        ).order_by("pk")
        for reg in rows:
            cancel(reg, reason=gettext("Kein Platz frei geworden"), notice="no_place")
            done += 1
    return done


# --- Zahlung ---


def on_invoice_paid(invoice) -> None:
    """Aus billing: Rechnung ist ganz bezahlt. Bestätigung einmal je Anmeldung."""
    rows = list(
        Registration.objects.filter(
            invoice=invoice,
            status=Registration.Status.REGISTERED,
            payment_confirmed_at__isnull=True,
        ).values_list("pk", flat=True)
    )
    if not rows:
        return
    Registration.objects.filter(pk__in=rows).update(payment_confirmed_at=timezone.now())
    from . import notify

    for pk in rows:
        transaction.on_commit(lambda pk=pk: notify.payment_received(pk))


def paid_state(reg: Registration) -> str:
    """free | open | partly | paid | cancelled | waiting"""
    if reg.status == Registration.Status.CANCELLED:
        return "cancelled"
    if reg.status == Registration.Status.WAITING:
        return "waiting"
    inv = reg.invoice
    if inv is None:
        return "free"
    if inv.status in ("paid", "settled"):
        return "paid"
    if inv.paid > 0:
        return "partly"
    return "open"


def summary(setup: RegistrationSetup) -> dict:
    regs = Registration.objects.filter(setup=setup, status=Registration.Status.REGISTERED)
    totals = regs.aggregate(total=Sum("total"))
    paid = regs.filter(invoice__isnull=False).aggregate(s=Sum("invoice__paid"))["s"] or ZERO
    cancelled = Registration.objects.filter(setup=setup, status=Registration.Status.CANCELLED)
    refund = (
        cancelled.filter(invoice__status="cancelled").aggregate(s=Sum("invoice__paid"))["s"] or ZERO
    )
    fees = Registration.objects.filter(setup=setup).aggregate(s=Sum("cancel_fee"))["s"] or ZERO
    return {
        "registrations": regs.count(),
        "persons": taken(setup),
        "waiting": waiting_count(setup),
        "total": str(totals["total"] or ZERO),
        "paid": str(paid),
        "open": str(max(ZERO, (totals["total"] or ZERO) - paid)),
        "fees": str(fees),
        "refund": str(refund),
    }


# --- Datenschutz ---


def forget_membership(membership: Membership) -> None:
    """Daten eines Mitglieds gelöscht: Anmeldungen bleiben gezählt, ohne Person."""
    Registration.objects.filter(membership=membership).update(membership=None)
    Participant.objects.filter(membership=membership).update(membership=None)
    CourseLeader.objects.filter(membership=membership).delete()


GUEST_KEEP_DAYS = 183


def purge_due(now: datetime.datetime | None = None) -> int:
    """Angaben von Anmeldungen ohne Mitgliedschaft ein halbes Jahr nach dem Termin
    anonymisieren (Fachfrage F12). Die Rechnung bleibt nach ihrer eigenen Frist."""
    from core.tenancy import rls_bypass

    now = now or timezone.now()
    limit = now - datetime.timedelta(days=GUEST_KEEP_DAYS)
    done = 0
    with rls_bypass():
        # Kurse (Terminserien): erst ein halbes Jahr nach dem letzten Kurstag; Serien ohne
        # Ende gelten ein Jahr lang
        rows = (
            Registration.objects.filter(purged_at__isnull=True, setup__event__ends_at__lt=limit)
            .filter(
                Q(setup__event__repeat=Event.Repeat.NONE)
                | Q(setup__event__repeat_until__lt=limit.date())
                | Q(
                    setup__event__repeat_until__isnull=True,
                    setup__event__ends_at__lt=limit - datetime.timedelta(days=OPEN_END_DAYS),
                )
            )
            .select_related("setup__event")
        )
        for reg in rows.iterator():
            with transaction.atomic():
                parts = reg.participants.filter(membership__isnull=True)
                for p in parts:
                    p.name = gettext("Gast")
                    p.birth_date = None
                    p.answers = {}
                    p.health = ""
                    p.guardians = []
                    p.save(update_fields=["name", "birth_date", "answers", "health", "guardians"])
                fields = ["purged_at", "updated_at"]
                if reg.membership_id is None:
                    reg.name = gettext("gelöscht")
                    reg.email = ""
                    reg.phone = ""
                    reg.address = ""
                    fields += ["name", "email", "phone", "address"]
                reg.note = ""
                if reg.membership_id is None:
                    reg.answers = {}
                    fields.append("answers")
                    # Infoschreiben an Gäste: Name und Adressen im Versandprotokoll löschen
                    for row in reg.circulars.all():
                        row.first_name = ""
                        row.last_name = gettext("gelöscht")
                        row.email = ""
                        row.address = ""
                        row.values = {}
                        row.save(
                            update_fields=["first_name", "last_name", "email", "address", "values"]
                        )
                # Der Link „Anmeldung ansehen“ erlischt mit der Löschfrist
                reg.access_nonce = ""
                reg.purged_at = now
                reg.save(update_fields=fields + ["note", "access_nonce"])
                done += 1
    return done
