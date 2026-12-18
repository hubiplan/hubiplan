"""Belegerkennung: Betrag, Datum, Lieferant und Rechnungsnummer aus Foto oder PDF vorschlagen.

Der Text kommt aus der Textebene der PDF oder aus lokaler Texterkennung (Tesseract) in einem
eigenen Prozess (``finance/beleg_text.py``). Keine Datei verlässt den Server. Das Ergebnis ist
nur ein Vorschlag: Die Person prüft ihn, bevor gebucht oder eingereicht wird.
Siehe docs/belegerkennung.md.
"""

from __future__ import annotations

import datetime
import json
import logging
import re
from decimal import Decimal, InvalidOperation

from django.utils import timezone

logger = logging.getLogger(__name__)

PROZESS_SEKUNDEN = 60
PROZESS_SPEICHER = 1536 * 1024 * 1024
MAX_TEXT = 20_000

# Zeilen mit dem Endbetrag, stärkste zuerst
_SUMME = [
    re.compile(p, re.I)
    for p in (
        r"zu\s*zahlen|zahlbetrag|rechnungsbetrag|endbetrag|gesamtbetrag|amount\s+due",
        r"gesamt\s*(?:summe|brutto)?|summe|total|brutto",
        r"\b(?:ec|karte|kartenzahlung|girocard|visa|mastercard|betrag)\b",
    )
]
# Zeilen, deren Betrag nie der Endbetrag ist
_NICHT = re.compile(
    r"netto|mwst|ust\b|umsatzsteuer|steuer|tax|r(?:ü|ue)ckgeld|gegeben|wechselgeld|rabatt|"
    r"pfand|zwischensumme|subtotal|anzahl|menge",
    re.I,
)
# Nicht der Anfang eines Datums wie 31.02.2026
_BETRAG = re.compile(r"(?<![\d.,])(-?\d{1,3}(?:[.\s]\d{3})+|-?\d+)[.,](\d{2})(?!\d|%|[.,]\d)")
_MONATE = {
    "januar": 1, "jan": 1, "februar": 2, "feb": 2, "märz": 3, "maerz": 3, "mär": 3, "mrz": 3,
    "april": 4, "apr": 4, "mai": 5, "juni": 6, "jun": 6, "juli": 7, "jul": 7, "august": 8,
    "aug": 8, "september": 9, "sep": 9, "sept": 9, "oktober": 10, "okt": 10, "november": 11,
    "nov": 11, "dezember": 12, "dez": 12,
}  # fmt: skip
_DATUM_DE = re.compile(r"(?<!\d)(\d{1,2})[./](\d{1,2})[./](\d{4}|\d{2})(?!\d)")
_DATUM_ISO = re.compile(r"(?<!\d)(\d{4})-(\d{2})-(\d{2})(?!\d)")
_DATUM_TEXT = re.compile(r"(?<!\d)(\d{1,2})\.?\s+([A-Za-zäÄ]{3,9})\.?\s+(\d{4})(?!\d)")
_DATUM_WORT = re.compile(r"rechnungsdatum|belegdatum|datum|date", re.I)
_ANDERES_DATUM = re.compile(r"liefer|leistung|fällig|faellig|due", re.I)
_NUMMER = re.compile(
    r"(?:rechnungs?|beleg|bon|quittungs?|invoice)\s*-?\s*(?:nummer|nr\.?|no\.?|number|#)\s*[:#.]?\s*"
    r"([A-Z0-9][A-Z0-9\-/.]{1,29})",
    re.I,
)
_IBAN = re.compile(r"\b([A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){3,7}(?:\s?[A-Z0-9]{1,3})?)\b")
_KEIN_NAME = re.compile(
    r"rechnung|quittung|kassenbon|beleg|invoice|receipt|datum|tel|fax|www\.|https?:|@|"
    r"str(?:aße|asse|\.)|\d{5}\s|\bust\b|ust-?id|steuer|seite|kasse|bon\b|danke|thank",
    re.I,
)
_FIRMA = re.compile(r"\b(?:gmbh|ug|ag|kg|ohg|gbr|mbh|ltd|inc)\b|\be\.\s?[kv]\.", re.I)


def _betrag(gross: str, cent: str) -> Decimal | None:
    try:
        wert = Decimal(re.sub(r"[.\s]", "", gross) + "." + cent)
    except InvalidOperation:
        return None
    return wert if Decimal("0.01") <= abs(wert) < Decimal("1000000") else None


def _betraege(zeile: str) -> list[Decimal]:
    return [b for b in (_betrag(m.group(1), m.group(2)) for m in _BETRAG.finditer(zeile)) if b]


def betrag(zeilen: list[str]) -> Decimal | None:
    """Endbetrag: Betrag in der stärksten Summenzeile (der letzte darin), sonst der größte."""
    for muster in _SUMME:
        for i, zeile in enumerate(zeilen):
            if not muster.search(zeile) or _NICHT.search(zeile):
                continue
            werte = _betraege(zeile)
            if not werte and i + 1 < len(zeilen) and not _NICHT.search(zeilen[i + 1]):
                # Betrag in der Zeile darunter (Tabellen, Texterkennung in Spalten)
                werte = _betraege(zeilen[i + 1])
            positiv = [w for w in werte if w > 0]
            if positiv:
                return positiv[-1]
    alle = [w for z in zeilen if not _NICHT.search(z) for w in _betraege(z) if w > 0]
    return max(alle) if alle else None


def _tag(jahr: int, monat: int, tag: int, heute: datetime.date) -> datetime.date | None:
    if jahr < 100:
        jahr += 2000
    try:
        d = datetime.date(jahr, monat, tag)
    except ValueError:
        return None
    # Belege aus der Zukunft oder von vor mehr als drei Jahren sind eher Fehllesungen
    if d > heute + datetime.timedelta(days=1) or d < heute - datetime.timedelta(days=3 * 366):
        return None
    return d


def _daten(zeile: str, heute: datetime.date) -> list[datetime.date]:
    gefunden = []
    for m in _DATUM_DE.finditer(zeile):
        gefunden.append(_tag(int(m.group(3)), int(m.group(2)), int(m.group(1)), heute))
    for m in _DATUM_ISO.finditer(zeile):
        gefunden.append(_tag(int(m.group(1)), int(m.group(2)), int(m.group(3)), heute))
    for m in _DATUM_TEXT.finditer(zeile):
        monat = _MONATE.get(m.group(2).lower())
        if monat:
            gefunden.append(_tag(int(m.group(3)), monat, int(m.group(1)), heute))
    return [d for d in gefunden if d]


def datum(zeilen: list[str], heute: datetime.date) -> datetime.date | None:
    """Rechnungs- oder Belegdatum; sonst das erste gültige Datum."""
    for zeile in zeilen:
        if _DATUM_WORT.search(zeile) and not re.search(
            r"liefer|leistung|fällig|faellig", zeile, re.I
        ):
            treffer = _daten(zeile, heute)
            if treffer:
                return treffer[0]
    for zeile in zeilen:
        treffer = _daten(zeile, heute)
        if treffer:
            return treffer[0]
    return None


def lieferant(zeilen: list[str]) -> str:
    """Name oben auf dem Beleg: eine Zeile mit Rechtsform, sonst die erste Namenszeile."""
    oben = [z for z in zeilen[:10] if len(re.sub(r"[^A-Za-zÄÖÜäöüß]", "", z)) >= 3]
    for zeile in oben:
        if _FIRMA.search(zeile) and not re.search(r"str(?:aße|asse|\.)|\d{5}\s", zeile, re.I):
            return zeile[:200]
    for zeile in oben:
        buchstaben = len(re.sub(r"[^A-Za-zÄÖÜäöüß]", "", zeile))
        if (
            not _KEIN_NAME.search(zeile)
            and not _BETRAG.search(zeile)
            and buchstaben >= len(zeile.replace(" ", "")) * 0.6
        ):
            return zeile[:200]
    return ""


def nummer(text: str) -> str:
    m = _NUMMER.search(text)
    return m.group(1).rstrip(".-/")[:100] if m and re.search(r"\d", m.group(1)) else ""


def _iban_ok(iban: str) -> bool:
    umgestellt = iban[4:] + iban[:4]
    ziffern = "".join(str(int(c, 36)) for c in umgestellt)
    return 15 <= len(iban) <= 34 and int(ziffern) % 97 == 1


def iban(text: str) -> str:
    for m in _IBAN.finditer(text.upper()):
        kandidat = m.group(1).replace(" ", "")
        if _iban_ok(kandidat):
            return kandidat
    return ""


def auswerten(text: str, heute: datetime.date | None = None) -> dict:
    """Vorschlag aus dem Belegtext; leere Felder, wo nichts sicher erkennbar ist."""
    heute = heute or timezone.localdate()
    zeilen = [re.sub(r"\s+", " ", z).strip() for z in text[:MAX_TEXT].splitlines()]
    zeilen = [z for z in zeilen if z]
    wert = betrag(zeilen)
    tag = datum(zeilen, heute)
    return {
        "amount": f"{wert:.2f}" if wert is not None else "",
        "date": tag.isoformat() if tag else "",
        "seller": lieferant(zeilen),
        "number": nummer(text[:MAX_TEXT]),
        "iban": iban(text[:MAX_TEXT]),
    }


def belegtext(data: bytes) -> dict:
    """Text der Datei aus dem eigenen Prozess; leer, wenn nichts lesbar war."""
    import subprocess
    import sys
    from pathlib import Path

    try:
        lauf = subprocess.run(  # noqa: S603 - festes Modul, keine Shell, Datei über stdin
            [sys.executable, "-m", "finance.beleg_text", str(PROZESS_SPEICHER)],
            input=data,
            capture_output=True,
            timeout=PROZESS_SEKUNDEN,
            cwd=Path(__file__).resolve().parent.parent,
            check=False,
        )
    except subprocess.TimeoutExpired:
        logger.warning("Belegerkennung nach %s s abgebrochen", PROZESS_SEKUNDEN)
        return {"text": "", "source": ""}
    if lauf.returncode != 0:
        logger.warning("Belegerkennung: Datei nicht lesbar (Code %s)", lauf.returncode)
        return {"text": "", "source": ""}
    try:
        return json.loads(lauf.stdout)
    except ValueError:
        return {"text": "", "source": ""}


def erkennen(data: bytes, content_type: str) -> dict | None:
    """Vorschlag zu einem Foto oder einer PDF; None, wenn weder Betrag noch Datum erkannt wurden."""
    if content_type != "application/pdf" and not content_type.startswith("image/"):
        return None
    gelesen = belegtext(data)
    ergebnis = auswerten(gelesen.get("text", ""))
    if not ergebnis["amount"] and not ergebnis["date"]:
        return None
    return {**ergebnis, "recognized": True, "source": gelesen.get("source", "")}
