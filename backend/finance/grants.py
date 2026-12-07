"""Zuschüsse und Fördermittel (Lückenliste 06.12.2026, Nr. 8).

Ein Zuschuss hat einen Stand (geplant, beantragt, bewilligt, nachgewiesen …), Fristen für
Antrag und Verwendungsnachweis und Buchungen: Einnahmen sind Auszahlungen des Geldgebers,
Ausgaben seine Verwendung. Gezählt werden wie bei Zweckbindungen keine Stornos und keine
stornierten Buchungen. Der Verwendungsnachweis (zahlenmäßiger Teil) ist eine Excel-Datei mit
Auszahlungen und Ausgaben.
"""

from __future__ import annotations

import datetime
from decimal import Decimal

from django.db.models import Count, Q, Sum
from django.utils import timezone
from django.utils.formats import date_format
from django.utils.translation import gettext
from rest_framework.exceptions import ValidationError

from access.catalog import FINANCE_VIEW
from access.modules import module_on
from core.berichte import xlsx

from .models import Booking, Grant

MODULE = "grants"
ZERO = Decimal("0.00")
# So viele Tage vor einer Frist erscheint der Zuschuss unter „Zu erledigen“
REMIND_DAYS = 30
OPEN = (Grant.Status.PLANNED, Grant.Status.APPLIED, Grant.Status.GRANTED)


def enabled(org) -> bool:
    return module_on(org, MODULE)


def check_assignable(org, grant: Grant) -> None:
    """Eine Buchung darf nur auf einen Zuschuss verweisen, wenn das Modul an ist und der
    Zuschuss nicht abgelehnt wurde."""
    if not enabled(org):
        raise ValidationError({"grant": gettext("Zuschüsse sind nicht eingeschaltet.")})
    if grant.status == Grant.Status.REJECTED:
        raise ValidationError({"grant": gettext("Dieser Zuschuss wurde abgelehnt.")})


def _valid(qs):
    return qs.filter(cancels__isnull=True, cancellation__isnull=True)


def _sums(org) -> dict[int, dict]:
    rows = (
        _valid(Booking.objects.filter(organization=org, grant__isnull=False))
        .values("grant_id")
        .annotate(
            received=Sum("amount", filter=Q(kind=Booking.Kind.INCOME)),
            used=Sum("amount", filter=Q(kind=Booking.Kind.EXPENSE)),
            n=Count("pk"),
        )
        .order_by()
    )
    return {r["grant_id"]: r for r in rows}


def deadline(grant: Grant) -> tuple[str, datetime.date] | None:
    """Nächste Frist: Antrag (geplant) oder Verwendungsnachweis (bewilligt, nicht eingereicht)."""
    if grant.status == Grant.Status.PLANNED and grant.apply_until:
        return "apply", grant.apply_until
    if grant.status == Grant.Status.GRANTED and grant.proof_due and not grant.proof_sent_on:
        return "proof", grant.proof_due
    return None


def figures(grant: Grant, sums: dict | None = None) -> dict:
    s = sums if sums is not None else _sums(grant.organization).get(grant.pk, {})
    received = s.get("received") or ZERO
    used = s.get("used") or ZERO
    granted = grant.amount_granted
    return {
        "received": received,
        "used": used,
        # Noch nicht verwendet: ausgezahlt, aber nicht ausgegeben
        "unused": received - used,
        # Noch ausstehend: bewilligt, aber noch nicht ausgezahlt
        "outstanding": (granted - received) if granted is not None else None,
        "bookings": s.get("n") or 0,
    }


def data(grant: Grant, sums: dict | None = None, today: datetime.date | None = None) -> dict:
    today = today or timezone.localdate()
    due = deadline(grant)
    return {
        "id": grant.pk,
        "name": grant.name,
        "funder": grant.funder,
        "file_number": grant.file_number,
        "purpose": grant.purpose,
        "status": grant.status,
        "status_label": grant.get_status_display(),
        "amount_requested": grant.amount_requested,
        "amount_granted": grant.amount_granted,
        "own_share": grant.own_share,
        "apply_until": grant.apply_until,
        "applied_on": grant.applied_on,
        "decided_on": grant.decided_on,
        "period_from": grant.period_from,
        "period_until": grant.period_until,
        "proof_due": grant.proof_due,
        "proof_sent_on": grant.proof_sent_on,
        "note": grant.note,
        "deadline": ({"kind": due[0], "date": due[1], "overdue": due[1] < today} if due else None),
        **figures(grant, sums),
    }


def overview(org, today: datetime.date | None = None) -> list[dict]:
    sums = _sums(org)
    return [data(g, sums.get(g.pk, {}), today) for g in Grant.objects.filter(organization=org)]


def bookings(grant: Grant) -> list[Booking]:
    return list(
        _valid(Booking.objects.filter(organization=grant.organization, grant=grant))
        .select_related("organization", "category", "account")
        .order_by("date", "pk")
    )


def clean(attrs: dict, instance: Grant | None = None) -> None:
    """Plausibel: Förderzeitraum in der richtigen Reihenfolge, Beträge nicht negativ."""

    def get(name):
        return attrs.get(name, getattr(instance, name, None) if instance else None)

    errors = {}
    for name in ("amount_requested", "amount_granted", "own_share"):
        value = get(name)
        if value is not None and value < 0:
            errors[name] = gettext("Der Betrag darf nicht negativ sein.")
    start, end = get("period_from"), get("period_until")
    if start and end and end < start:
        errors["period_until"] = gettext("Das Ende liegt vor dem Beginn.")
    if get("status") == Grant.Status.GRANTED and get("amount_granted") is None:
        errors["amount_granted"] = gettext("Bitte den bewilligten Betrag eintragen.")
    if errors:
        raise ValidationError(errors)


def check_deletable(grant: Grant) -> None:
    if Booking.objects.filter(organization=grant.organization, grant=grant).exists():
        raise ValidationError(
            gettext("Zu diesem Zuschuss gibt es Buchungen; bitte stattdessen abschließen.")
        )


def proof_xlsx(grant: Grant) -> bytes:
    """Zahlenmäßiger Verwendungsnachweis: Übersicht, Auszahlungen und Ausgaben."""
    f = figures(grant)
    rows = bookings(grant)
    period = ""
    if grant.period_from or grant.period_until:
        start = f"{grant.period_from:%d.%m.%Y}" if grant.period_from else ""
        end = f"{grant.period_until:%d.%m.%Y}" if grant.period_until else ""
        period = f"{start} bis {end}".strip()
    summary = [
        ["Angabe", "Wert"],
        ["Vorhaben", grant.name],
        ["Geldgeber", grant.funder],
        ["Aktenzeichen", grant.file_number],
        ["Förderzeitraum", period],
        ["Bewilligt", grant.amount_granted if grant.amount_granted is not None else ""],
        ["Eigenanteil", grant.own_share if grant.own_share is not None else ""],
        ["Ausgezahlt", f["received"]],
        ["Ausgaben", f["used"]],
        ["Noch nicht verwendet", f["unused"]],
    ]
    head = ["Nr.", "Datum", "Buchungstext", "Empfänger/Zahler", "Kategorie", "Beleg-Nr.", "Betrag"]

    def table(kind):
        return [
            head,
            *[
                [
                    b.display_number,
                    b.date,
                    b.text,
                    b.counterparty,
                    b.category_label or "",
                    b.reference,
                    b.amount,
                ]
                for b in rows
                if b.kind == kind
            ],
        ]

    return xlsx(
        grant.organization,
        [
            ("Übersicht", summary),
            ("Auszahlungen", table(Booking.Kind.INCOME)),
            ("Ausgaben", table(Booking.Kind.EXPENSE)),
        ],
        money_from=1,
    )


def tasks(org, perms: set[str], today: datetime.date | None = None) -> list[dict]:
    """Fristen unter „Zu erledigen“: Antragsfrist und Verwendungsnachweis, 30 Tage vorher."""

    if FINANCE_VIEW not in perms or not enabled(org):
        return []
    today = today or timezone.localdate()
    horizon = today + datetime.timedelta(days=REMIND_DAYS)
    out = []
    for grant in Grant.objects.filter(organization=org, status__in=OPEN):
        due = deadline(grant)
        if not due or due[1] > horizon:
            continue
        kind, day = due
        title = (
            gettext("Antrag stellen: {name}")
            if kind == "apply"
            else gettext("Verwendungsnachweis einreichen: {name}")
        ).format(name=grant.name)
        overdue = day < today
        when = date_format(day, "SHORT_DATE_FORMAT", use_l10n=True)
        out.append(
            {
                "kind": f"grant_{kind}",
                "area": "finance",
                "kind_label": gettext("Zuschüsse"),
                "title": title,
                "detail": (
                    gettext("überfällig seit {date}") if overdue else gettext("Frist {date}")
                ).format(date=when),
                "created_at": grant.created_at,
                "ref": grant.pk,
                "link": f"/finanzen/zuschuesse?zuschuss={grant.pk}",
                "highlight": overdue or (day - today).days <= 7,
            }
        )
    return out
