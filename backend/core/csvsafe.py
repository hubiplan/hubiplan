"""Zellen für CSV-Dateien, die ein Tabellenprogramm nicht als Formel ausführt.

Excel und LibreOffice werten in CSV-Dateien Text mit „=“, „+“, „-“ oder „@“ am Anfang als Formel
aus, auch nach Leerzeichen, Tabulator oder Zeilenumbruch. Solche Texte bekommen ein Hochkomma
davor; reine Zahlen wie „-12,50“ bleiben Zahlen (Sicherheitsprüfung 29.11.2026, H-12).
"""

from __future__ import annotations

import re

FORMULA_START = ("=", "+", "-", "@")
_NUMBER = re.compile(r"[-+]?\d[\d.]*(,\d+)?")


def safe_csv_cell(value):
    if not isinstance(value, str):
        return value
    head = value.lstrip(" \t\r\n")
    if value.startswith(("\t", "\r")) or head.startswith(FORMULA_START):
        if _NUMBER.fullmatch(value.strip()):
            return value
        return "'" + value
    return value
