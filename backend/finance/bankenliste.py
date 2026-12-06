"""FinTS-Adresse zu einer Bankleitzahl aus der Bankenliste des Betreibers.

Die Deutsche Kreditwirtschaft schickt registrierten Herstellern eine Liste der Banken mit ihren
FinTS-Adressen. Sie darf nicht weitergegeben werden und liegt deshalb nicht im Projekt: Jeder
Betreiber legt seine eigene Fassung auf dem Server ab (docs/bankanbindung.md). Ohne Datei gibt es
keinen Vorschlag; die Adresse wird dann wie bisher von Hand eingetragen.

Gelesen wird die CSV-Fassung (Semikolon, Windows-1252 oder UTF-8). Spalten werden über ihre
Überschrift gefunden, nicht über die Position. Zeilen ohne Bankleitzahl oder ohne PIN/TAN-Adresse
werden übersprungen; steht eine Bankleitzahl mehrfach da, gilt die erste Zeile mit Adresse.
Der Inhalt bleibt zwischengespeichert, bis sich Änderungszeit oder Größe der Datei ändern.
Ein Fehler in der Datei führt nie zu einem Fehler beim Bankzugang, nur zu „kein Vorschlag“.
"""

from __future__ import annotations

import csv
import io
import logging
import threading
from pathlib import Path

from django.conf import settings

from .bankweg import BankError
from .fints_weg import check_url

log = logging.getLogger(__name__)

# Überschriften ohne Leerzeichen und in Kleinbuchstaben
_CODE = ("blz", "bankleitzahl")
_URL = ("pin/tan-zugangurl", "pin/tanzugangurl", "pintan-url", "pin/tan-url", "fints-url")
_NAME = ("institut", "bank", "name")
_PLACE = ("ort",)

_lock = threading.Lock()
_cache: dict = {"key": None, "rows": {}}


def path() -> Path:
    configured = getattr(settings, "FINTS_BANK_LIST", "")
    if configured:
        return Path(configured)
    return Path(settings.PRIVATE_ROOT) / "fints" / "bankenliste.csv"


def _norm(header: str) -> str:
    return "".join(header.split()).lower()


def _column(header: list[str], names: tuple[str, ...]) -> int | None:
    normed = [_norm(h) for h in header]
    for name in names:
        if name in normed:
            return normed.index(name)
    return None


def _decode(raw: bytes) -> str:
    if raw.startswith(b"\xef\xbb\xbf"):
        return raw[3:].decode("utf-8")
    try:
        return raw.decode("utf-8")
    except UnicodeDecodeError:
        return raw.decode("cp1252", errors="replace")


def parse(raw: bytes) -> dict[str, dict[str, str]]:
    """Bankleitzahl -> {"name", "place", "url"}. Unbrauchbare Zeilen fallen weg."""
    text = _decode(raw)
    reader = csv.reader(io.StringIO(text), delimiter=";")
    header = None
    for row in reader:
        if any(cell.strip() for cell in row):
            header = row
            break
    if header is None:
        return {}
    code_col, url_col = _column(header, _CODE), _column(header, _URL)
    if code_col is None or url_col is None:
        raise ValueError("Spalten BLZ oder PIN/TAN-Adresse fehlen")
    name_col, place_col = _column(header, _NAME), _column(header, _PLACE)

    def cell(row: list[str], col: int | None) -> str:
        return row[col].strip() if col is not None and col < len(row) else ""

    rows: dict[str, dict[str, str]] = {}
    for row in reader:
        code = "".join(cell(row, code_col).split())
        url = cell(row, url_col)
        if not (len(code) == 8 and code.isdigit()) or not url or code in rows:
            continue
        rows[code] = {"name": cell(row, name_col), "place": cell(row, place_col), "url": url}
    return rows


def _rows() -> dict[str, dict[str, str]]:
    file = path()
    try:
        stat = file.stat()
    except OSError:
        return {}
    key = (str(file), stat.st_mtime_ns, stat.st_size)
    with _lock:
        if _cache["key"] == key:
            return _cache["rows"]
        try:
            rows = parse(file.read_bytes())
        except (OSError, ValueError, csv.Error) as exc:
            log.warning("FinTS-Bankenliste unbrauchbar: %s", exc)
            rows = {}
        _cache["key"], _cache["rows"] = key, rows
        return rows


def available() -> bool:
    """Liegt eine brauchbare Bankenliste vor?"""
    return bool(_rows())


def lookup(bank_code: str) -> dict[str, str] | None:
    """Name und FinTS-Adresse zur Bankleitzahl, oder None. Die Adresse ist geprüft (https)."""
    code = "".join((bank_code or "").split())
    if not (len(code) == 8 and code.isdigit()):
        return None
    row = _rows().get(code)
    if not row:
        return None
    try:
        url = check_url(row["url"])
    except BankError:
        return None
    name = ", ".join(part for part in (row["name"], row["place"]) if part)
    return {"name": name, "url": url}
