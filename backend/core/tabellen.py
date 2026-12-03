"""Excel- und CSV-Dateien einlesen (Importe in Mitgliedern, Würden, Ämtern, Chronik, Partnern …)."""

from __future__ import annotations

import csv
import datetime
import io
import zipfile
from pathlib import Path

from django.utils.translation import gettext
from openpyxl import load_workbook

from core.zipsicher import ZIP_FEHLER

MAX_ROWS = 20000
MAX_COLUMNS = 200
# Beim Lesen höchstens so viele Zeilen (Daten + Kopf + ein paar Leerzeilen) ansehen,
# danach sofort abbrechen statt die ganze Datei in den Speicher zu holen.
MAX_SCAN_ROWS = MAX_ROWS + 1000


class ReadError(Exception):
    pass


def _cell(value):
    if isinstance(value, datetime.datetime):
        return value.date() if value.time() == datetime.time() else value
    if isinstance(value, float) and value.is_integer():
        return int(value)
    if isinstance(value, str):
        value = value.strip()
        # Älterer HUBIplan-Export schrieb ein Apostroph vor „+“, „-“ und „@“
        # (Datenaudit 08.11. DA-05)
        if len(value) > 1 and value[0] == "'" and value[1] in "+-@":
            value = value[1:]
        return value
    return value


def read_stored_table(fieldfile, file_name: str) -> tuple[list[str], list[list]]:
    """Wie read_table für eine gespeicherte (verschlüsselte) Datei: liest eine
    entschlüsselte Kopie im temporären Verzeichnis, die danach gelöscht wird."""
    from core.privatefiles import local_copy

    with local_copy(fieldfile, suffix=Path(file_name).suffix.lower()) as path:
        return read_table(path, file_name)


def read_table(path: str | Path, file_name: str) -> tuple[list[str], list[list]]:
    """Kopfzeile und Datenzeilen. Leere Zeilen entfallen."""
    suffix = Path(file_name).suffix.lower()
    if suffix in (".xlsx", ".xlsm"):
        rows = _read_xlsx(path)
    elif suffix in (".csv", ".txt"):
        rows = _read_csv(path)
    else:
        raise ReadError(gettext("Bitte eine Excel-Datei (.xlsx) oder CSV-Datei hochladen."))
    rows = [r for r in rows if any(v not in (None, "") for v in r)]
    if not rows:
        raise ReadError(gettext("Die Datei ist leer."))
    headers = [
        str(h).strip() if h not in (None, "") else f"Spalte {i + 1}" for i, h in enumerate(rows[0])
    ]
    data = rows[1:]
    if len(data) > MAX_ROWS:
        raise ReadError(gettext("Höchstens {MAX_ROWS} Zeilen je Datei.").format(MAX_ROWS=MAX_ROWS))
    width = len(headers)
    return headers, [(list(r) + [None] * width)[:width] for r in data]


# Entpackte Größe einer Excel-Datei (ZIP): vor dem Lesen begrenzen, damit eine kleine,
# stark gepackte Datei nicht Speicher und Rechenzeit verbraucht (Gesamtaudit 31.10.b, INF-S02)
MAX_UNPACKED = 100 * 1024 * 1024
MAX_RATIO = 200


def _check_zip(path) -> None:
    try:
        with zipfile.ZipFile(path) as zf:
            infos = zf.infolist()
    except ZIP_FEHLER as exc:
        raise ReadError(gettext("Die Excel-Datei lässt sich nicht lesen.")) from exc
    unpacked = sum(i.file_size for i in infos)
    packed = sum(i.compress_size for i in infos) or 1
    if unpacked > MAX_UNPACKED or unpacked / packed > MAX_RATIO:
        raise ReadError(gettext("Die Excel-Datei ist entpackt zu groß. Bitte als CSV speichern."))


def _read_xlsx(path) -> list[list]:
    _check_zip(path)
    try:
        wb = load_workbook(path, read_only=True, data_only=True)
    except Exception as exc:  # noqa: BLE001
        raise ReadError(gettext("Die Excel-Datei lässt sich nicht lesen.")) from exc
    try:
        return _xlsx_rows(wb)
    except ReadError:
        raise
    except Exception as exc:  # noqa: BLE001 - beschädigte Datei: openpyxl meldet vieles
        raise ReadError(gettext("Die Excel-Datei lässt sich nicht lesen.")) from exc
    finally:
        wb.close()


def _xlsx_rows(wb) -> list[list]:
    ws = wb.worksheets[0]
    rows = []
    kept = 0
    # Angegebene Breite, höchstens MAX_COLUMNS: übergroße Tabellenbreite nicht erst
    # aufbauen (GA-H02), normale Tabellen aber nicht bis MAX_COLUMNS auffüllen
    sized = ws.max_column is not None
    width = min(ws.max_column or MAX_COLUMNS, MAX_COLUMNS)
    for row in ws.iter_rows(values_only=True, max_col=width):
        row = row[:width]
        if not sized:
            # Ohne Größenangabe füllt openpyxl bis max_col auf: wie bisher nur echte Zellen
            end = len(row)
            while end and row[end - 1] is None:
                end -= 1
            row = row[:end]
        values = [_cell(v) for v in row]
        rows.append(values)
        if any(v not in (None, "") for v in values):
            kept += 1
        if kept > MAX_ROWS + 1 or len(rows) > MAX_SCAN_ROWS + MAX_ROWS:
            raise ReadError(
                gettext("Höchstens {MAX_ROWS} Zeilen je Datei.").format(MAX_ROWS=MAX_ROWS)
            )
    return rows


class _Semicolon(csv.excel):
    delimiter = ";"


def _read_csv(path) -> list[list]:
    raw = Path(path).read_bytes()
    for encoding in ("utf-8-sig", "cp1252"):
        try:
            text = raw.decode(encoding)
            break
        except UnicodeDecodeError:
            continue
    else:  # pragma: no cover
        raise ReadError(gettext("Unbekannte Zeichenkodierung."))
    try:
        dialect = csv.Sniffer().sniff(text[:4096], delimiters=";,\t")
    except csv.Error:
        dialect = _Semicolon
    rows = []
    try:
        # newline="": Zeilenenden gehören dem csv-Leser (einzelnes CR, Umbruch im Feld)
        for row in csv.reader(io.StringIO(text, newline=""), dialect):
            rows.append([_cell(v) for v in row[:MAX_COLUMNS]])
            if len(rows) > MAX_SCAN_ROWS + MAX_ROWS:
                raise ReadError(
                    gettext("Höchstens {MAX_ROWS} Zeilen je Datei.").format(MAX_ROWS=MAX_ROWS)
                )
    except csv.Error as exc:  # z. B. ein Feld über der Größengrenze, NUL-Zeichen
        raise ReadError(gettext("Die CSV-Datei lässt sich nicht lesen.")) from exc
    return rows


def map_columns(headers: list[str], columns) -> dict[str, int]:
    """Zielfeld → Spaltennummer anhand der Überschriften; je Feld zählt die erste Überschrift,
    die in ``columns[feld]`` steht (ohne Groß-/Kleinschreibung und Leerraum am Rand)."""
    result: dict[str, int] = {}
    for index, header in enumerate(headers):
        h = str(header).strip().lower()
        for target, names in columns.items():
            if target not in result and h in names:
                result[target] = index
    return result
