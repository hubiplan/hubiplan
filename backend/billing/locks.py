"""Sperren für „Rückgängig“ (``changes/tracking.py``): Festgeschriebene Rechnungen und
Buchungen zu freigegebenen Eingangsrechnungen bleiben, wie sie sind (GoBD). Angemeldet in
``apps.py``, damit die Änderungsverfolgung diesen Bereich nicht importieren muss."""

from __future__ import annotations

from changes import tracking
from incoming.models import IncomingInvoice

LOCKED_INVOICE = "Betrifft eine festgeschriebene Rechnung."


def invoice(values: dict) -> str:
    return LOCKED_INVOICE if values.get("status") not in (None, "draft") else ""


def invoice_line(values: dict) -> str:
    from .models import Invoice

    if not values.get("invoice_id"):
        return ""
    status = (
        Invoice._base_manager.filter(pk=values["invoice_id"])
        .values_list("status", flat=True)
        .first()
    )
    return LOCKED_INVOICE if status not in (None, "draft") else ""


def booking(booking_id: int) -> str:
    if IncomingInvoice._base_manager.filter(booking_id=booking_id).exists():
        return "Die Buchung ist einer freigegebenen Eingangsrechnung zugeordnet."
    return ""


def register() -> None:
    tracking.register_lock("billing.invoice", invoice)
    tracking.register_lock("billing.invoiceline", invoice_line)
    tracking.register_booking_owner(booking)
