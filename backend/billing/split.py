"""Kosten aufteilen: ein Gesamtbetrag wird zu Rechnungen je Mitglied (docs/kostenaufteilung.md).

Für Ausgaben, die der Verein vorstreckt und auf mehrere Mitglieder umlegt: Mannschaftsfahrt,
Hallenmiete, Trikotsatz, Eintrittskarten. Der Verein kann einen Anteil selbst tragen
(Zuschuss); der Rest wird gleich oder nach Anteilen (z. B. 1 für Kinder, 2 für Erwachsene)
verteilt. Rundungscent gehen der Reihe nach an die ersten Personen, so dass die Summe der
Rechnungen genau dem umgelegten Betrag entspricht.

Jede Person bekommt eine festgeschriebene Rechnung mit einem Posten. Wer ein gültiges
Lastschriftmandat hat, erscheint damit im nächsten Lastschriftlauf; wer will, bezahlt online im
Mitgliederbereich. Auf Wunsch geht die Rechnung gleich per Mail hinaus.
"""

from __future__ import annotations

import datetime
from dataclasses import dataclass
from decimal import ROUND_DOWN, Decimal, InvalidOperation

from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext as _
from rest_framework.exceptions import ValidationError

from audit.log import record
from finance.models import Category, Project
from members.models import Membership

from . import services
from .models import Invoice, InvoiceLine

MAX_PEOPLE = 300
MAX_SHARE = 99
CENT = Decimal("0.01")


@dataclass
class Share:
    membership: Membership
    weight: int
    amount: Decimal = Decimal("0")


def _amount(value, field: str, *, allow_zero: bool = False) -> Decimal:
    try:
        amount = Decimal(str(value if value not in (None, "") else "0").replace(",", "."))
    except (InvalidOperation, ValueError):
        raise ValidationError({field: _("Bitte einen Betrag angeben.")}) from None
    if amount != amount.quantize(CENT) or amount < 0 or amount > Decimal("999999.99"):
        raise ValidationError({field: _("Bitte einen Betrag in Euro und Cent angeben.")})
    if amount == 0 and not allow_zero:
        raise ValidationError({field: _("Bitte einen Betrag angeben.")})
    return amount


def _text(data, key: str, limit: int, *, required: bool = False) -> str:
    value = str(data.get(key) or "").strip()
    if required and not value:
        raise ValidationError({key: _("Bitte einen Betreff angeben.")})
    if len(value) > limit:
        raise ValidationError({key: _("Höchstens {n} Zeichen.").format(n=limit)})
    return value


def _people(org, raw) -> list[Share]:
    """``[{membership, share}]``; ``share`` (Anteil) 1–99, Standard 1."""
    if not isinstance(raw, list) or not raw:
        raise ValidationError({"people": _("Bitte mindestens ein Mitglied wählen.")})
    if len(raw) > MAX_PEOPLE:
        raise ValidationError(
            {"people": _("Höchstens {n} Mitglieder auf einmal.").format(n=MAX_PEOPLE)}
        )
    weights: dict[int, int] = {}
    for item in raw:
        if not isinstance(item, dict):
            raise ValidationError({"people": _("Unbekannte Angabe.")})
        try:
            pk = int(item.get("membership"))
            weight = int(item.get("share") if item.get("share") not in (None, "") else 1)
        except (TypeError, ValueError):
            raise ValidationError({"people": _("Unbekannte Angabe.")}) from None
        if not 1 <= weight <= MAX_SHARE:
            raise ValidationError({"people": _("Anteile von 1 bis {n}.").format(n=MAX_SHARE)})
        if pk in weights:
            raise ValidationError({"people": _("Jedes Mitglied nur einmal.")})
        weights[pk] = weight
    found = {
        m.pk: m
        for m in Membership.objects.filter(organization=org, pk__in=weights).select_related(
            "person"
        )
    }
    if len(found) != len(weights):
        raise ValidationError({"people": _("Unbekanntes Mitglied.")})
    return [Share(found[pk], w) for pk, w in weights.items()]


def distribute(total: Decimal, shares: list[Share]) -> list[Share]:
    """Verteilt ``total`` nach Anteilen auf ganze Cent; Restcent der Reihe nach."""
    cents = int((total / CENT).to_integral_value())
    weight_sum = sum(s.weight for s in shares)
    given = 0
    for s in shares:
        part = (Decimal(cents) * s.weight / weight_sum).to_integral_value(rounding=ROUND_DOWN)
        s.amount = part * CENT
        given += int(part)
    rest = cents - given
    for s in shares:
        if rest <= 0:
            break
        s.amount += CENT
        rest -= 1
    return shares


@dataclass
class Plan:
    subject: str
    text: str
    total: Decimal
    club_share: Decimal
    shares: list[Share]
    due_date: datetime.date
    category: Category | None
    project: Project | None


def plan(org, data) -> Plan:
    subject = _text(data, "subject", 200, required=True)
    text = _text(data, "text", 200) or subject
    total = _amount(data.get("total"), "total")
    club_share = _amount(data.get("club_share"), "club_share", allow_zero=True)
    if club_share >= total:
        raise ValidationError({"club_share": _("Der Vereinsanteil ist so hoch wie die Kosten.")})
    shares = distribute(total - club_share, _people(org, data.get("people")))
    if any(s.amount <= 0 for s in shares):
        raise ValidationError({"total": _("Der Betrag reicht nicht für alle Mitglieder.")})
    today = timezone.localdate()
    if data.get("due_date"):
        try:
            due = datetime.date.fromisoformat(str(data["due_date"]))
        except ValueError:
            raise ValidationError({"due_date": _("Bitte ein Datum angeben.")}) from None
        if due < today:
            raise ValidationError({"due_date": _("Fällig vor dem Rechnungsdatum?")})
    else:
        due = today + datetime.timedelta(days=services.settings_for(org).due_days)
    category = None
    if data.get("category") not in (None, ""):
        category = Category.objects.filter(organization=org, pk=data.get("category")).first()
        if category is None or not category.allows("income"):
            raise ValidationError({"category": _("Die Kategorie gilt nicht für Einnahmen.")})
    project = None
    if data.get("project") not in (None, ""):
        project = Project.objects.filter(organization=org, pk=data.get("project")).first()
        if project is None:
            raise ValidationError({"project": _("Unbekannte Veranstaltung.")})
    return Plan(subject, text, total, club_share, shares, due, category, project)


def preview(p: Plan) -> dict:
    return {
        "total": str(p.total),
        "club_share": str(p.club_share),
        "split": str(p.total - p.club_share),
        "due_date": p.due_date.isoformat(),
        "people": [
            {
                "membership": s.membership.pk,
                "name": s.membership.person.display_name,
                "share": s.weight,
                "amount": str(s.amount),
            }
            for s in p.shares
        ],
    }


def _detail(p: Plan, s: Share) -> str:
    people = len(p.shares)
    if p.club_share:
        base = _("Gesamt {total} €, Vereinsanteil {club} €, aufgeteilt auf {n} Personen").format(
            total=services._euro(p.total).replace(" €", ""),
            club=services._euro(p.club_share).replace(" €", ""),
            n=people,
        )
    else:
        base = _("Gesamt {total} €, aufgeteilt auf {n} Personen").format(
            total=services._euro(p.total).replace(" €", ""), n=people
        )
    if any(x.weight != 1 for x in p.shares):
        base += " · " + _("Anteil {n}").format(n=s.weight)
    return base[:200]


@transaction.atomic
def create(org, p: Plan, user) -> list[Invoice]:
    today = timezone.localdate()
    invoices = []
    for s in p.shares:
        invoice = Invoice.objects.create(
            organization=org,
            recipient_kind=Invoice.Recipient.MEMBER,
            membership=s.membership,
            payment_category=p.category,
            project=p.project,
            date=today,
            due_date=p.due_date,
            subject=p.subject,
            note=_("Bitte bei der Überweisung die Rechnungsnummer angeben."),
            created_by=user,
            **services.member_recipient(org, s.membership),
        )
        InvoiceLine.objects.create(
            organization=org,
            invoice=invoice,
            position=1,
            text=p.text,
            detail=_detail(p, s),
            amount=s.amount,
        )
        services.finalize(invoice)
        invoices.append(invoice)
    record(
        org,
        user,
        "create",
        invoices[0],
        {
            "Kosten aufgeteilt": [
                None,
                f"{p.subject}: {services._euro(p.total - p.club_share)} auf {len(invoices)}",
            ]
        },
    )
    return invoices
