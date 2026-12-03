"""Vermögensübersicht zum Ende eines Geschäftsjahres (Konzept vereinskasse-steuern, S7).

Teil des Kassenberichts für die Mitgliederversammlung: Kontenstände, offene Forderungen aus
Rechnungen, Anlagevermögen mit Buchwert (Anlagenverzeichnis), offene Verbindlichkeiten aus
dem Rechnungseingang und davon in Rücklagen gebundene Mittel. Alles zum Stichtag: was erst
nach dem Jahresende bezahlt wurde, war am Stichtag noch offen.
"""

from __future__ import annotations

import datetime
from collections.abc import Callable
from decimal import Decimal
from typing import Any

from access.modules import module_on

from . import services
from .models import Account, Reserve

ZERO = Decimal("0.00")

# Offene Forderungen zum Stichtag: ``source(org, last)`` liefert ``(Summe, Anzahl)``; offene
# Verbindlichkeiten: ``source(org, last)`` liefert Zeilen mit seller, number, date, due_date und
# amount. Rechnungen und Auslagen bauen auf der Kasse auf und melden sich in ``apps.py`` an.
_receivable_sources: dict[str, Callable[[Any, datetime.date], tuple[Decimal, int]]] = {}
_liability_sources: dict[str, Callable[[Any, datetime.date], list[dict]]] = {}


def register_receivables(name: str, source: Callable) -> None:
    _receivable_sources[name] = source


def register_liabilities(name: str, source: Callable) -> None:
    _liability_sources[name] = source


def _receivables(org, last: datetime.date) -> dict:
    total, count = ZERO, 0
    for source in _receivable_sources.values():
        part_total, part_count = source(org, last)
        total += part_total
        count += part_count
    return {"total": total, "count": count}


def _liabilities(org, last: datetime.date) -> dict:
    rows = [row for source in _liability_sources.values() for row in source(org, last)]
    rows.sort(key=lambda r: (r["due_date"] or r["date"], r["seller"].casefold()))
    return {"total": sum((r["amount"] for r in rows), ZERO), "count": len(rows), "items": rows}


def report(org, year: int) -> dict:
    start, last = org.fiscal_range(year)
    balances = services.balances(org.pk, before=last + datetime.timedelta(days=1))
    accounts = [
        {"id": a.pk, "name": a.name, "kind": a.kind, "balance": balances.get(a.pk, ZERO)}
        for a in Account.objects.filter(organization=org, opening_date__lte=last)
        if a.is_active or balances.get(a.pk, ZERO)
    ]
    cash = sum((a["balance"] for a in accounts), ZERO)
    receivables = _receivables(org, last)
    liabilities = _liabilities(org, last)
    fixed = None
    if module_on(org, "tax"):
        from . import assets

        register = assets.register(org, year)
        if register["rows"]:
            fixed = {
                "total": register["totals"]["book_end"],
                "count": sum(1 for r in register["rows"] if r["book_end"]),
            }
    reserves = None
    if org.reserves_on:
        from . import reserves as reserve_logic

        sums = reserve_logic.balances(org, until=last)
        names = dict(Reserve.objects.filter(organization=org).values_list("pk", "name"))
        items = [{"name": names[pk], "balance": value} for pk, value in sums.items() if value]
        reserves = {
            "total": sum((r["balance"] for r in items), ZERO),
            "items": sorted(items, key=lambda r: r["name"].casefold()),
        }
    total = cash + receivables["total"] + (fixed["total"] if fixed else ZERO)
    net = total - liabilities["total"]
    bound = reserves["total"] if reserves else ZERO
    return {
        "year": year,
        "label": org.fiscal_label(year),
        "start_date": start,
        "end_date": last,
        "accounts": accounts,
        "cash": cash,
        "receivables": receivables,
        "fixed_assets": fixed,
        "liabilities": liabilities,
        "assets_total": total,
        "net": net,
        "reserves": reserves,
        "free": net - bound,
    }
