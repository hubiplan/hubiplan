"""Beträge und Steuersätze als Text und enthaltene Umsatzsteuer.

Gemeinsam für Kasse (Quittungen) und Rechnungen, die auf der Kasse aufbauen.
"""

from __future__ import annotations

from decimal import ROUND_HALF_UP, Decimal

CENT = Decimal("0.01")


def euro(value: Decimal) -> str:
    text = f"{value:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")
    return f"{text} €"


def rate_text(rate: Decimal) -> str:
    return f"{rate.normalize():f} %".replace(".", ",")


def included_vat(gross: Decimal, rate: Decimal) -> Decimal:
    """Enthaltene Umsatzsteuer eines Bruttobetrags, kaufmännisch auf Cent gerundet.

    Gemeinsam für Rechnungen und Quittungen (Audit 31.10. FIN31-06: vorher rundete die
    Quittung einen halben Cent ab, die Rechnung auf)."""
    return (gross * rate / (Decimal(100) + rate)).quantize(CENT, ROUND_HALF_UP)
