"""Auslagen sperren das Löschen einer Einheit wie die Bücher der Kasse
(``finance.services.finance_records_of``, § 147 AO)."""

from __future__ import annotations

from finance import services as finance_services

from .models import ExpenseClaim


def records(unit) -> list:
    return [
        (ExpenseClaim.objects.filter(organization=unit), "Auslagen"),
        (ExpenseClaim.objects.filter(department=unit), "zugeordnete Auslagen"),
    ]


def register() -> None:
    finance_services.register_records("expenses", records)
