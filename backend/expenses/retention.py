"""Auslagen in der Aufbewahrung der Kasse (finance/retention.py, docs/aufbewahrung.md).

Ausgezahlte Auslagen sind Teil der Buchführung: Ihre Belege sind die Belege der Buchung und
gehen mit ihnen nach 8 Jahren; Antrag, Verlauf und Sammelüberweisung werden mit den Büchern
nach 10 Jahren anonymisiert. Abgelehnte und zurückgezogene Anträge räumt
``services.purge`` (täglich) früher auf.
"""

from __future__ import annotations

from audit.log import ANON
from core.encfields import update_encrypted
from finance import retention

from .models import ExpenseClaim


def purge_documents(org, bookings, delete_file) -> int:
    """Belegdateien ausgezahlter Auslagen dieser Buchungen entfernen."""
    from .models import ExpenseClaim, ExpenseFile

    claims = ExpenseClaim.objects.filter(organization=org, booking__in=bookings)
    n = 0
    for row in ExpenseFile.objects.filter(organization=org, claim__in=claims).exclude(file=""):
        # Gemeinsame Datei mit dem Buchungsbeleg: den löscht die Kasse selbst
        if row.receipt_id is None:
            delete_file(row.file)
        row.file = ""
        row.save(update_fields=["file"])
        n += 1
    return n


def anonymize(org, bookings) -> int:
    from .models import (
        ExpenseClaim,
        ExpenseEvent,
        ExpenseLine,
        TransferItem,
        TransferRun,
    )

    claims = ExpenseClaim.objects.filter(organization=org, booking__in=bookings)
    n = update_encrypted(
        claims, purpose=ANON, note="", name=ANON, email="", route="", payee={}, membership=None
    )
    update_encrypted(ExpenseLine.objects.filter(organization=org, claim__in=claims), text="")
    update_encrypted(
        ExpenseEvent.objects.filter(organization=org, claim__in=claims), who="", text=""
    )
    items = TransferItem.objects.filter(organization=org, claim__in=claims)
    update_encrypted(items, payee={"holder": ANON, "iban": "", "bic": ""})
    runs = TransferRun.objects.filter(organization=org, items__in=items).distinct()
    update_encrypted(runs.order_by(), debtor={"holder": ANON, "iban": "", "bic": ""})
    return n


def _early_documents(org, start, end, bookings, delete_file) -> dict[str, int]:
    return {"Auslagenbelege": purge_documents(org, bookings, delete_file)}


def _records(org, start, end, bookings, ids) -> dict[str, int]:
    return {"Auslagen": anonymize(org, bookings)}


def register() -> None:
    retention.register(
        "expenses",
        20,
        retention.Holding(
            days=((ExpenseClaim, "created_at__date"),),
            early_documents=_early_documents,
            records=_records,
        ),
    )
