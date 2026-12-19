"""Beitrag der Rechnungen zur Vermögensübersicht der Kasse (``finance/net_assets.py``)."""

from __future__ import annotations

import datetime
from decimal import Decimal, InvalidOperation

from django.db.models import Sum
from django.utils import timezone

from finance import net_assets
from incoming.models import IncomingInvoice

from .models import Invoice, Payment

ZERO = Decimal("0.00")


def receivables(org, last: datetime.date) -> tuple[Decimal, int]:
    """Offene Rechnungen an Mitglieder und Geschäftspartner zum Stichtag (nur Summen)."""
    invoices = list(
        Invoice.objects.filter(organization=org, date__lte=last).exclude(
            status__in=[Invoice.Status.DRAFT, Invoice.Status.CANCELLED, Invoice.Status.SETTLED]
        )
    )
    paid = {
        row["invoice_id"]: row["s"] or ZERO
        for row in Payment.objects.filter(invoice__in=invoices, date__lte=last)
        .values("invoice_id")
        .annotate(s=Sum("amount"))
        .order_by()
    }
    total, count = ZERO, 0
    for inv in invoices:
        open_amount = inv.total - inv.prepaid - paid.get(inv.pk, ZERO)
        if open_amount > 0:
            total += open_amount
            count += 1
    return total, count


def _amount(value) -> Decimal | None:
    try:
        return Decimal(str(value)).quantize(Decimal("0.01"))
    except (InvalidOperation, TypeError, ValueError):
        return None


def liabilities(org, last: datetime.date) -> list[dict]:
    """Eingangsrechnungen bis zum Stichtag, die am Stichtag noch nicht bezahlt waren."""
    rows = []
    qs = (
        IncomingInvoice.objects.filter(organization=org)
        .exclude(status="rejected")
        .select_related("booking")
    )
    for item in qs:
        data = item.data or {}
        if data.get("credit_note") or data.get("currency", "EUR") != "EUR":
            continue
        try:
            issued = datetime.date.fromisoformat(str(data.get("date") or ""))
        except ValueError:
            issued = timezone.localdate(item.created_at)
        if issued > last:
            continue
        if item.booking_id and item.booking.date <= last:
            continue
        amount = _amount(data.get("payable"))
        if amount is None or amount <= 0:
            continue
        due = None
        try:
            due = datetime.date.fromisoformat(str(data.get("due_date") or ""))
        except ValueError:
            pass
        rows.append(
            {
                "seller": str(data.get("seller") or ""),
                "number": str(data.get("number") or ""),
                "date": issued,
                "due_date": due,
                "amount": amount,
            }
        )
    return rows


def register() -> None:
    net_assets.register_receivables("billing", receivables)
    net_assets.register_liabilities("billing.incoming", liabilities)
