"""Beitrag der Auslagen zur Vermögensübersicht der Kasse (``finance/net_assets.py``)."""

from __future__ import annotations

import datetime

from django.utils import timezone

from finance import net_assets

from .models import ExpenseClaim
from .services import enabled, person_name


def liabilities(org, last: datetime.date) -> list[dict]:
    """Freigegebene Auslagen, die am Stichtag noch nicht ausgezahlt waren (docs/auslagen.md, A3)."""
    if not enabled(org):
        return []
    S = ExpenseClaim.Status
    qs = (
        ExpenseClaim.objects.filter(organization=org, approved_at__isnull=False)
        .filter(status__in=(S.APPROVED, S.PAID))
        .select_related("membership__person", "advance")
    )
    rows = []
    for claim in qs:
        approved = timezone.localdate(claim.approved_at)
        if approved > last:
            continue
        if claim.paid_at and timezone.localdate(claim.paid_at) <= last:
            continue
        amount = claim.amount_due
        if amount <= 0:
            continue
        rows.append(
            {
                "seller": person_name(claim),
                "number": claim.number,
                "date": approved,
                "due_date": None,
                "amount": amount,
            }
        )
    return rows


def register() -> None:
    net_assets.register_liabilities("expenses", liabilities)
