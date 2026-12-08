"""Rechnungen sperren das Löschen einer Einheit wie die Bücher der Kasse
(``finance.services.finance_records_of``, § 147 AO)."""

from __future__ import annotations

from finance import services as finance_services
from incoming.models import IncomingInvoice

from .models import DebitRun, Dunning, Invoice


def records(unit) -> list:
    return [
        (Invoice.objects.filter(organization=unit), "Rechnungen"),
        (Invoice.objects.filter(department=unit), "zugeordnete Rechnungen"),
        (DebitRun.objects.filter(organization=unit), "Lastschriftläufe"),
        (Dunning.objects.filter(organization=unit), "Mahnungen"),
        (IncomingInvoice.objects.filter(organization=unit), "Eingangsrechnungen"),
    ]


def register() -> None:
    finance_services.register_records("billing", records)
