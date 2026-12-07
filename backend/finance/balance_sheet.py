"""Bilanz und Gewinn- und Verlustrechnung aus der Kasse (Lückenliste 06.12.2026, Nr. 9).

HUBIplan führt ein Kassenbuch (Zahlungen). Die Bilanz zum Ende eines Geschäftsjahres entsteht
daraus, ohne zweite Buchführung:

Aktiva
  A. Anlagevermögen: Buchwerte aus dem Anlagenverzeichnis (Anlagen „nur Verzeichnis“ zählen
     nicht, ihre Anschaffung bleibt Ausgabe)
  B. Umlaufvermögen: offene Forderungen aus Rechnungen, Kasse und Bank zum Stichtag
  C. Aktive Rechnungsabgrenzung (Abschlussposten)
Passiva
  A. Eigenkapital: Vereinsvermögen, Rücklagen (§ 62 AO), Jahresergebnis
  B. Rückstellungen (Abschlussposten)
  C. Verbindlichkeiten: offene Rechnungen im Rechnungseingang und Auslagen zum Stichtag
  D. Passive Rechnungsabgrenzung (Abschlussposten)

Das Eigenkapital ist, was nach Abzug der Schulden bleibt. Das Jahresergebnis der Gewinn- und
Verlustrechnung leitet sich aus den Einnahmen und Ausgaben je Kategorie ab und wird periodisch
richtig gestellt: Anschaffungen von Anlagen werden durch die Abschreibung ersetzt, Forderungen
und Verbindlichkeiten zählen im Jahr ihres Entstehens, Abschlussposten im Jahr, zu dem sie
gehören. Neu angelegte Konten bringen ihren Anfangsbestand als Zugang zum Vereinsvermögen mit.
Weicht das Eigenkapital zum Vorjahresende plus Ergebnis und Zugängen vom Eigenkapital zum
Jahresende ab, steht der Unterschied als Hinweis in der Auswertung (z. B. bei nachträglich
geänderten Anfangsbeständen).
"""

from __future__ import annotations

from decimal import Decimal

from django.utils.translation import gettext

from . import net_assets, services
from .models import Account, Category, FixedAsset, TaxArea, YearEndItem

ZERO = Decimal("0.00")
K = YearEndItem.Kind


def _fixed_assets(org, year: int) -> tuple[Decimal, dict]:
    """Buchwert zum Jahresende und Korrektur des Ergebnisses (Anschaffung gegen AfA)."""
    from . import assets

    start, last = org.fiscal_range(year)
    book = ZERO
    depreciation = ZERO
    residual = ZERO
    purchases = ZERO
    qs = (
        FixedAsset.objects.filter(organization=org)
        .exclude(method=FixedAsset.Method.NONE)
        .select_related("booking")
    )
    for asset in qs:
        values = assets.year_values(asset, org, year)
        book += values["book_end"]
        depreciation += values["depreciation"]
        residual += values["residual"]
        if asset.booking_id and start <= asset.booking.date <= last:
            purchases += asset.cost
    return book, {"purchases": purchases, "depreciation": depreciation, "residual": residual}


def _items(org, year: int) -> dict[str, list[YearEndItem]]:
    out: dict[str, list[YearEndItem]] = {k: [] for k in K.values}
    for item in YearEndItem.objects.filter(organization=org, year=year):
        out[item.kind].append(item)
    return out


def _sum(items) -> Decimal:
    return sum((i.amount for i in items), ZERO)


def _position(org, year: int) -> dict:
    """Bestände zum Ende eines Geschäftsjahres."""
    base = net_assets.report(org, year)
    book, adjustment = _fixed_assets(org, year)
    items = _items(org, year)
    reserves = base["reserves"]["total"] if base["reserves"] else ZERO
    aktiva = book + base["receivables"]["total"] + base["cash"] + _sum(items[K.PREPAID])
    debts = _sum(items[K.PROVISION]) + base["liabilities"]["total"] + _sum(items[K.DEFERRED])
    return {
        "base": base,
        "fixed": book,
        "adjustment": adjustment,
        "items": items,
        "reserves": reserves,
        "aktiva": aktiva,
        "equity": aktiva - debts,
    }


def _new_openings(org, year: int) -> Decimal:
    start, last = org.fiscal_range(year)
    return sum(
        (
            a.opening_balance
            for a in Account.objects.filter(
                organization=org, opening_date__gte=start, opening_date__lte=last
            )
        ),
        ZERO,
    )


def _item_rows(items: list[YearEndItem]) -> list[dict]:
    return [
        {
            "id": i.pk,
            "kind": i.kind,
            "text": i.text,
            "amount": i.amount,
            "tax_area": i.tax_area,
        }
        for i in items
    ]


def report(org, year: int) -> dict:
    now = _position(org, year)
    prev = _position(org, year - 1)
    overview = services._overview(org, year)
    accounts = dict(Category.objects.filter(organization=org).values_list("pk", "datev_account"))
    labels = dict(TaxArea.choices)

    def line(c: dict, amount: Decimal) -> dict:
        return {
            "id": c["id"],
            "name": c["name"],
            "account": accounts.get(c["id"], ""),
            "tax_area": c["tax_area"] or "",
            "area_label": str(labels.get(c["tax_area"], "")),
            "amount": amount,
        }

    income = [line(c, c["income"]) for c in overview["categories"] if c["income"]]
    expense = [line(c, c["expense"]) for c in overview["categories"] if c["expense"]]
    cash_result = overview["totals"]["result"]

    # Richtigstellung: periodengerecht statt nach Zahlung (Vorzeichen wirkt aufs Ergebnis)
    adj = now["adjustment"]
    base_now, base_prev = now["base"], prev["base"]
    i_now, i_prev = now["items"], prev["items"]
    corrections = [
        (
            "assets_purchase",
            gettext("Anschaffungen von Anlagen (stattdessen Abschreibung)"),
            adj["purchases"],
        ),
        ("depreciation", gettext("Abschreibungen auf Anlagen"), -adj["depreciation"]),
        ("disposals", gettext("Restbuchwert abgegangener Anlagen"), -adj["residual"]),
        (
            "receivables",
            gettext("Veränderung der offenen Forderungen"),
            base_now["receivables"]["total"] - base_prev["receivables"]["total"],
        ),
        (
            "liabilities",
            gettext("Veränderung der offenen Verbindlichkeiten"),
            -(base_now["liabilities"]["total"] - base_prev["liabilities"]["total"]),
        ),
        (
            "provisions",
            gettext("Veränderung der Rückstellungen"),
            -(_sum(i_now[K.PROVISION]) - _sum(i_prev[K.PROVISION])),
        ),
        (
            "prepaid",
            gettext("Veränderung der aktiven Rechnungsabgrenzung"),
            _sum(i_now[K.PREPAID]) - _sum(i_prev[K.PREPAID]),
        ),
        (
            "deferred",
            gettext("Veränderung der passiven Rechnungsabgrenzung"),
            -(_sum(i_now[K.DEFERRED]) - _sum(i_prev[K.DEFERRED])),
        ),
    ]
    correction_rows = [
        {"key": key, "label": label, "amount": amount}
        for key, label, amount in corrections
        if amount
    ]
    result = cash_result + sum((r["amount"] for r in correction_rows), ZERO)
    openings = _new_openings(org, year)
    equity = now["equity"]
    reserves = now["reserves"]
    expected = prev["equity"] + result + openings
    difference = equity - expected
    warnings = []
    if difference:
        warnings.append(
            {
                "kind": "difference",
                "text": gettext(
                    "Das Eigenkapital zum Jahresende weicht um {x} € vom Vorjahr plus Ergebnis "
                    "ab. Meist wurde ein Anfangsbestand oder eine Buchung im Vorjahr "
                    "nachträglich geändert."
                ).format(x=f"{difference:.2f}".replace(".", ",")),
            }
        )
    liabilities = base_now["liabilities"]
    return {
        "year": year,
        "label": org.fiscal_label(year),
        "start_date": base_now["start_date"],
        "end_date": base_now["end_date"],
        "years": overview["years"],
        "tax_areas_enabled": org.tax_areas_on,
        "aktiva": {
            "fixed_assets": now["fixed"],
            "receivables": base_now["receivables"]["total"],
            "receivables_count": base_now["receivables"]["count"],
            "accounts": base_now["accounts"],
            "cash": base_now["cash"],
            "prepaid": _sum(i_now[K.PREPAID]),
            "total": now["aktiva"],
        },
        "passiva": {
            "equity": equity,
            "club_capital": equity - reserves - result,
            "reserves": reserves,
            "reserve_items": base_now["reserves"]["items"] if base_now["reserves"] else [],
            "result": result,
            "provisions": _sum(i_now[K.PROVISION]),
            "liabilities": liabilities["total"],
            "liabilities_count": liabilities["count"],
            "deferred": _sum(i_now[K.DEFERRED]),
            "total": now["aktiva"],
        },
        "previous": {"equity": prev["equity"], "aktiva": prev["aktiva"]},
        "income_statement": {
            "income": income,
            "expense": expense,
            "income_total": overview["totals"]["income"],
            "expense_total": overview["totals"]["expense"],
            "cash_result": cash_result,
            "corrections": correction_rows,
            "result": result,
        },
        "new_openings": openings,
        "items": _item_rows([i for kind in K.values for i in i_now[kind]]),
        "item_kinds": [{"value": v, "label": str(lbl)} for v, lbl in K.choices],
        "tax_areas": [{"value": v, "label": str(lbl)} for v, lbl in TaxArea.choices],
        "closed": services.is_closed(org, year),
        "warnings": warnings,
    }
