"""Aufwandsvergütungen (Übungsleiter- und Ehrenamtspauschale) als Sammelauszahlung.

Die Kasse legt für mehrere Personen auf einmal je eine Auslage der Art „Aufwandsvergütung“ an,
etwa aus den Übungsleiterstunden eines Zeitraums. Danach laufen sie wie jede Auslage: Freigabe
durch eine andere Person (mit zweiter Freigabe ab der eingestellten Grenze), Auszahlung bar,
per Überweisung oder in der Sammelüberweisung (Datei oder direkt bei der Bank). Die Auszahlung
bucht mit der Vergütungsart und zählt damit gegen den Freibetrag der Person im Kalenderjahr;
ein Verzicht wird zur Aufwandsspende.

Bankverbindung aus dem gültigen SEPA-Mandat; ohne Mandat bar (die Kasse kann es ändern).
"""

from __future__ import annotations

import datetime
from decimal import Decimal

from django.core.exceptions import ValidationError
from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext

from finance import allowances
from finance.models import Booking, Category
from members.models import Membership

from . import services
from .models import ExpenseClaim, ExpenseEvent, ExpenseLine

MAX_ROWS = 200
KINDS = (Booking.Allowance.TRAINER, Booking.Allowance.VOLUNTEER)


def _category(org, value) -> Category:
    category = (
        Category.objects.filter(organization=org, is_active=True, pk=value).first()
        if value not in (None, "")
        else None
    )
    if category is None or not category.allows("expense"):
        raise ValidationError({"category": gettext("Bitte eine Kategorie für Ausgaben wählen.")})
    return category


def _rows(org, rows) -> list[tuple[Membership, Decimal, str]]:
    if not isinstance(rows, list) or not rows:
        raise ValidationError({"rows": gettext("Bitte mindestens eine Person wählen.")})
    if len(rows) > MAX_ROWS:
        raise ValidationError({"rows": gettext("Bitte höchstens 200 Personen auf einmal.")})
    ids = [r.get("membership") for r in rows if isinstance(r, dict)]
    found = {
        m.pk: m
        for m in Membership.objects.filter(organization=org, pk__in=ids).select_related("person")
    }
    clean = []
    seen: set[int] = set()
    for row in rows:
        member = found.get(row.get("membership")) if isinstance(row, dict) else None
        if member is None:
            raise ValidationError({"rows": gettext("Unbekanntes Mitglied.")})
        if member.pk in seen:
            raise ValidationError({"rows": gettext("Jede Person nur einmal.")})
        seen.add(member.pk)
        amount = services.money(row.get("amount"))
        if amount <= 0 or amount > services.MAX_AMOUNT:
            raise ValidationError(
                {"rows": gettext("Jede Person braucht einen Betrag größer als 0.")}
            )
        clean.append((member, amount, services._clean_text(row.get("text"), 200)))
    return clean


def used(org, year: int) -> dict[int, dict[str, Decimal]]:
    """Schon ausgezahlte oder gespendete Vergütungen je Mitgliedschaft und Art im Jahr."""
    data = allowances.report(org, year)
    result: dict[int, dict[str, Decimal]] = {}
    for person in data["people"]:
        if person["membership"]:
            result[person["membership"]] = {k["kind"]: k["total"] for k in person["kinds"]}
    return result


def pending(org, year: int) -> dict[int, dict[str, Decimal]]:
    """Angelegte, noch nicht ausgezahlte Vergütungen je Mitgliedschaft und Art im Jahr."""
    result: dict[int, dict[str, Decimal]] = {}
    open_states = (
        ExpenseClaim.Status.SUBMITTED,
        ExpenseClaim.Status.CONFIRMED,
        ExpenseClaim.Status.APPROVED,
    )
    for claim in ExpenseClaim.objects.filter(
        organization=org,
        kind=ExpenseClaim.Kind.ALLOWANCE,
        status__in=open_states,
        purchase_date__year=year,
        membership__isnull=False,
    ).prefetch_related("lines"):
        row = result.setdefault(claim.membership_id, {})
        row[claim.allowance] = row.get(claim.allowance, Decimal("0")) + claim.payout_amount
    return result


def hint(org, year: int, membership_id: int, kind: str, amount: Decimal, cache=None) -> str:
    """Hinweis, wenn der Betrag den Freibetrag des Jahres überschreiten würde."""
    cache = cache if cache is not None else {}
    if "used" not in cache:
        cache["used"] = used(org, year)
        cache["pending"] = pending(org, year)
    limit = allowances.limits(year)[kind]
    before = cache["used"].get(membership_id, {}).get(kind, Decimal("0")) + cache["pending"].get(
        membership_id, {}
    ).get(kind, Decimal("0"))
    if before + amount <= limit:
        return ""
    return gettext(
        "Mit {amount} € wären es {total} € im Jahr {year}, mehr als der Freibetrag von {limit} €."
    ).format(
        amount=services.comma(amount),
        total=services.comma(before + amount),
        year=year,
        limit=services.comma(limit),
    )


@transaction.atomic
def create(
    org,
    user,
    *,
    allowance: str,
    category,
    rows,
    purpose: str,
    date: datetime.date | None = None,
) -> dict:
    """Je Person eine eingereichte Aufwandsvergütung anlegen.

    Freigeben muss danach eine andere Person (wer sie anlegt, zählt als Antragsteller).

    Antwort: angelegte Auslagen (Nummer, Name, Betrag, Stand) und Hinweise zum Freibetrag."""
    if not services.enabled(org):
        raise ValidationError(gettext("Das Modul Auslagen ist nicht eingeschaltet."))
    if allowance not in KINDS:
        raise ValidationError({"allowance": gettext("Bitte die Art der Vergütung wählen.")})
    category = _category(org, category)
    clean = _rows(org, rows)
    purpose = str(purpose or "").strip()[:1000]
    if not purpose:
        raise ValidationError({"purpose": gettext("Bitte den Zweck angeben (wofür, für wen).")})
    today = timezone.localdate()
    date = min(date or today, today)
    cache: dict = {}
    created = []
    for member, amount, text in clean:
        payee = services.suggested_payee(org, member)
        claim = ExpenseClaim.objects.create(
            organization=org,
            kind=ExpenseClaim.Kind.ALLOWANCE,
            allowance=allowance,
            source=ExpenseClaim.Source.TREASURY,
            membership=member,
            created_by=user,
            purpose=purpose,
            purchase_date=date,
            payout=ExpenseClaim.Payout.BANK if payee else ExpenseClaim.Payout.CASH,
            payee=payee,
        )
        ExpenseLine.objects.create(
            organization=org,
            claim=claim,
            amount=amount,
            text=text or purpose[:200],
            category=category,
        )
        services.log(claim, ExpenseEvent.Kind.CREATED, user)
        warn = hint(org, date.year, member.pk, allowance, amount, cache)
        claim = services.submit(claim, user, treasury=True)
        # Für den nächsten Hinweis zählt der eben angelegte Betrag mit
        per = cache["pending"].setdefault(member.pk, {})
        per[allowance] = per.get(allowance, Decimal("0")) + amount
        created.append(
            {
                "id": claim.pk,
                "number": claim.number,
                "name": services.person_name(claim),
                "amount": str(amount),
                "status": claim.status,
                "status_label": claim.get_status_display(),
                "payout": claim.payout,
                "hint": warn,
            }
        )
    return {"claims": created}
