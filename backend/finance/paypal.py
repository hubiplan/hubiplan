"""Umsätze eines PayPal-Kontos aus dem CSV-Export „Aktivitäten herunterladen“ lesen.

Ein PayPal-Konto ist im Kassenbuch ein eigenes Konto ohne IBAN. Die Datei kommt aus PayPal
unter Aktivitäten › Kontoauszüge › Aktivitäten herunterladen (Format CSV). Gelesen werden die
deutschen und die englischen Spaltennamen. Das Ergebnis hat dieselbe Form wie ein
CAMT-Kontoauszug (``camt.Statement``), damit Doppelerkennung und Vorschläge unverändert gelten:

- Je abgeschlossener Transaktion ein Umsatz über den **Bruttobetrag** (Zahlung, Spende,
  Rückzahlung, Abbuchung auf das Bankkonto …). Transaktionscode = Bankreferenz, damit ein
  zweiter Import derselben Zeilen erkannt wird.
- Das **PayPal-Entgelt** ist ein eigener Umsatz (Belastung), damit es mit eigener Kategorie
  (Kontoführung, Gebühren) gebucht wird und Rechnungen über den vollen Betrag aufgehen.
- Rechnungsnummer, Betreff und Hinweis gehen in den Verwendungszweck; so findet der Vorschlag
  „Rechnung“ die Rechnungsnummer wie bei einer Überweisung.
- Nicht abgeschlossene Zeilen (ausstehend, abgelehnt …) und reine Vermerke („Memo“) zählen
  nicht. Nur Euro: Zeilen in anderer Währung brechen den Import ab, damit kein Betrag falsch
  ins Kassenbuch kommt.
"""

from __future__ import annotations

import csv
import datetime
import io
import re
from decimal import Decimal, InvalidOperation

from django.utils.translation import gettext

from .camt import MAX_AMOUNT, MAX_FILE, MAX_LINES, CamtError, Line, Statement

# Spaltennamen: Deutsch und Englisch (PayPal schreibt sie je nach Kontosprache)
COLUMNS = {
    "date": ("Datum", "Date"),
    "name": ("Name",),
    "type": ("Beschreibung", "Typ", "Type"),
    "status": ("Status",),
    "currency": ("Währung", "Currency"),
    "gross": ("Brutto", "Gross"),
    "fee": ("Entgelt", "Gebühr", "Fee"),
    "code": ("Transaktionscode", "Transaction ID"),
    "related": ("Zugehöriger Transaktionscode", "Reference Txn ID"),
    "invoice": ("Rechnungsnummer", "Invoice Number"),
    "subject": ("Betreff", "Subject"),
    "note": ("Hinweis", "Note"),
    "impact": ("Auswirkung auf Guthaben", "Balance Impact"),
}
DONE = {"abgeschlossen", "completed"}
MEMO = {"memo"}


def looks_like(data: bytes) -> bool:
    """Ist die Datei ein PayPal-CSV (statt CAMT-XML oder ZIP)?"""
    head = data[:4000].decode("utf-8-sig", errors="ignore")
    first = head.splitlines()[0] if head else ""
    return ("Transaktionscode" in first or "Transaction ID" in first) and (
        "Brutto" in first or "Gross" in first
    )


def _text(data: bytes) -> str:
    for encoding in ("utf-8-sig", "cp1252"):
        try:
            return data.decode(encoding)
        except UnicodeDecodeError:
            continue
    raise CamtError(gettext("Die PayPal-Datei ist nicht lesbar."))


def _amount(raw: str) -> Decimal:
    value = (raw or "").strip().replace(" ", "").replace(" ", "")
    if not value:
        return Decimal("0")
    # 1.234,56 (deutsch) oder 1,234.56 (englisch): das letzte Trennzeichen ist das Komma
    if "," in value and value.rfind(",") > value.rfind("."):
        value = value.replace(".", "").replace(",", ".")
    else:
        value = value.replace(",", "")
    try:
        amount = Decimal(value)
    except InvalidOperation:
        raise CamtError(
            gettext("Der Betrag „{value}“ in der PayPal-Datei ist nicht lesbar.").format(value=raw)
        ) from None
    if abs(amount) > MAX_AMOUNT:
        raise CamtError(gettext("Ein Betrag in der PayPal-Datei ist zu groß."))
    return amount


def _date(raw: str) -> datetime.date:
    value = (raw or "").strip()
    for pattern in ("%d.%m.%Y", "%Y-%m-%d", "%m/%d/%Y"):
        try:
            return datetime.datetime.strptime(value, pattern).date()
        except ValueError:
            continue
    raise CamtError(
        gettext("Das Datum „{value}“ in der PayPal-Datei ist nicht lesbar.").format(value=raw)
    )


def _columns(header: list[str]) -> dict[str, int]:
    names = [h.strip() for h in header]
    found = {}
    for key, options in COLUMNS.items():
        for option in options:
            if option in names:
                found[key] = names.index(option)
                break
    missing = [COLUMNS[k][0] for k in ("date", "gross", "code") if k not in found]
    if missing:
        raise CamtError(
            gettext("In der PayPal-Datei fehlen die Spalten: {names}.").format(
                names=", ".join(missing)
            )
        )
    return found


def _purpose(row, col) -> str:
    def get(key):
        return row[col[key]].strip() if key in col and col[key] < len(row) else ""

    parts = []
    if get("invoice"):
        parts.append(get("invoice"))
    for key in ("subject", "note", "type"):
        if get(key) and get(key) not in parts:
            parts.append(get(key))
    return " · ".join(parts)


def parse(data: bytes) -> list[Statement]:
    """Alle abgeschlossenen Euro-Transaktionen als ein Auszug ohne IBAN."""
    if len(data) > MAX_FILE:
        raise CamtError(gettext("Die Datei ist größer als 10 MB."))
    text = _text(data)
    first = text.splitlines()[0] if text else ""
    delimiter = max([",", ";", "\t"], key=first.count)
    rows = list(csv.reader(io.StringIO(text), delimiter=delimiter))
    if not rows:
        raise CamtError(gettext("Die PayPal-Datei ist leer."))
    col = _columns(rows[0])
    statement = Statement(iban="")

    def get(row, key):
        return row[col[key]].strip() if key in col and col[key] < len(row) else ""

    for row in rows[1:]:
        if not any(cell.strip() for cell in row):
            continue
        status = get(row, "status").lower()
        if "status" in col and status not in DONE:
            continue
        if get(row, "impact").lower() in MEMO:
            continue
        currency = get(row, "currency").upper() or "EUR"
        if currency != "EUR":
            raise CamtError(
                gettext(
                    "Die PayPal-Datei enthält Umsätze in {currency}. Bitte nur Euro-Umsätze "
                    "exportieren (Filter Währung: EUR). Eingelesen wurde nichts."
                ).format(currency=currency)
            )
        day = _date(get(row, "date"))
        code = re.sub(r"[^A-Za-z0-9-]", "", get(row, "code"))[:60]
        name = get(row, "name")[:200]
        gross = _amount(get(row, "gross"))
        fee = _amount(get(row, "fee"))
        if gross:
            statement.lines.append(
                Line(
                    date=day,
                    value_date=day,
                    amount=abs(gross),
                    credit=gross > 0,
                    name=name,
                    purpose=_purpose(row, col)[:500],
                    bank_ref=code,
                    end_to_end=re.sub(r"[^A-Za-z0-9-]", "", get(row, "related"))[:35],
                )
            )
        if fee:
            statement.lines.append(
                Line(
                    date=day,
                    value_date=day,
                    amount=abs(fee),
                    credit=fee > 0,
                    name="PayPal",
                    # Gespeicherter Text in der Vereinssprache (Deutsch), nicht der Nutzersprache
                    purpose=f"PayPal-Entgelt zu {code}"[:500],
                    bank_ref=f"{code}-E"[:100],
                )
            )
        if len(statement.lines) > MAX_LINES:
            raise CamtError(gettext("Höchstens {n} Umsätze je Datei.").format(n=MAX_LINES))
    if not statement.lines:
        raise CamtError(gettext("Die PayPal-Datei enthält keine abgeschlossenen Umsätze."))
    days = [line.date for line in statement.lines]
    statement.date_from, statement.date_to = min(days), max(days)
    start, end = statement.date_from, statement.date_to
    statement.ref = f"PayPal {start:%d.%m.%Y} bis {end:%d.%m.%Y}"
    statement.number_occurrences()
    return [statement]
