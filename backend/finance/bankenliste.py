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


# --- Einspielen über die Plattformverwaltung (finance/bankenliste_views.py) ---

MAX_UPLOAD = 20 * 1024 * 1024  # ZIP oder CSV, wie hochgeladen
MAX_CSV = 10 * 1024 * 1024  # die CSV, auch entpackt aus der ZIP


class ListError(ValueError):
    """Unbrauchbare Datei; ``message`` ist für die Oberfläche bestimmt."""

    def __init__(self, message: str):
        super().__init__(message)
        self.message = message


def csv_from_upload(raw: bytes) -> bytes:
    """Aus der ZIP der DK nur die eine CSV lesen (im Speicher), sonst die Datei selbst."""
    import zipfile

    from django.utils.translation import gettext

    if len(raw) > MAX_UPLOAD:
        raise ListError(gettext("Die Datei ist zu groß."))
    if not raw.startswith(b"PK\x03\x04"):
        if len(raw) > MAX_CSV:
            raise ListError(gettext("Die Datei ist zu groß."))
        return raw
    try:
        with zipfile.ZipFile(io.BytesIO(raw)) as archive:
            members = [
                info
                for info in archive.infolist()
                if not info.is_dir() and info.filename.lower().endswith(".csv")
            ]
            if len(members) != 1:
                raise ListError(
                    gettext(
                        "In der ZIP-Datei muss genau eine CSV-Datei mit der Bankenliste liegen."
                    )
                )
            info = members[0]
            if info.file_size > MAX_CSV:
                raise ListError(gettext("Die Datei ist zu groß."))
            with archive.open(info) as fh:
                data = fh.read(MAX_CSV + 1)
    except (zipfile.BadZipFile, RuntimeError, NotImplementedError, EOFError, OSError) as exc:
        raise ListError(gettext("Die ZIP-Datei lässt sich nicht lesen.")) from exc
    if len(data) > MAX_CSV:
        raise ListError(gettext("Die Datei ist zu groß."))
    return data


def check(raw: bytes) -> int:
    """Wie viele Banken mit FinTS-Adresse die CSV enthält; unbrauchbar: ``ListError``."""
    from django.utils.translation import gettext

    try:
        rows = parse(raw)
    except (ValueError, csv.Error) as exc:
        raise ListError(
            gettext(
                "Das ist keine Bankenliste: Es fehlen die Spalten „BLZ“ und „PIN/TAN-Zugang URL“."
            )
        ) from exc
    if not rows:
        raise ListError(gettext("Die Bankenliste enthält keine Bank mit FinTS-Adresse."))
    return len(rows)


def writable() -> bool:
    """Lässt sich die Liste an ``path()`` ablegen (Ordner notfalls anlegen)?"""
    import os

    folder = path().parent
    while not folder.exists() and folder != folder.parent:
        folder = folder.parent
    return folder.is_dir() and os.access(folder, os.W_OK | os.X_OK)


def store(raw: bytes) -> int:
    """Geprüfte CSV atomar an ``path()`` schreiben; gibt die Zahl der Banken zurück."""
    import os
    import tempfile

    from django.utils.translation import gettext

    count = check(raw)
    file = path()
    try:
        file.parent.mkdir(parents=True, exist_ok=True)
        fd, tmp = tempfile.mkstemp(dir=file.parent, prefix=".bankenliste-", suffix=".tmp")
        try:
            with os.fdopen(fd, "wb") as fh:
                fh.write(raw)
            os.chmod(tmp, 0o640)
            os.replace(tmp, file)
        except BaseException:
            Path(tmp).unlink(missing_ok=True)
            raise
    except OSError as exc:
        log.warning("FinTS-Bankenliste nicht gespeichert: %s", exc)
        raise ListError(
            gettext("Die Bankenliste lässt sich auf dem Server nicht speichern.")
        ) from exc
    return count


def remove() -> bool:
    from django.utils.translation import gettext

    file = path()
    try:
        if not file.exists():
            return False
        file.unlink()
    except OSError as exc:
        raise ListError(
            gettext("Die Bankenliste lässt sich auf dem Server nicht löschen.")
        ) from exc
    return True


def status() -> dict:
    """Zustand für die Plattformverwaltung, ohne Inhalte der Liste."""
    import datetime

    from django.utils import timezone

    from .bankweg import fints_available

    file = path()
    try:
        stat = file.stat()
        loaded_at = datetime.datetime.fromtimestamp(stat.st_mtime, tz=datetime.UTC)
    except OSError:
        stat, loaded_at = None, None
    return {
        "available": fints_available(),
        "present": stat is not None,
        "loaded_at": timezone.localtime(loaded_at).isoformat() if loaded_at else None,
        "banks": len(_rows()) if stat else 0,
        "writable": writable(),
        "custom_path": bool(getattr(settings, "FINTS_BANK_LIST", "")),
    }
