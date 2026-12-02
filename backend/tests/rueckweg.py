"""Sperren gegen Rückmigrationen direkt prüfen, ohne echte Rückmigration.

Eine echte Rückmigration auf einen frühen Stand von ``core`` nimmt alle späteren Migrationen
aller Bereiche zurück und baut dabei den Modellstand Schritt für Schritt neu auf; das dauert
inzwischen viele Minuten je Aufruf. Die Sperren selbst sind ein ``RunSQL`` mit ``reverse_sql``
als letztem Schritt ihrer Migration. Django nimmt die Schritte einer Migration in umgekehrter
Reihenfolge zurück, die Sperre läuft also vor jedem Schritt, der Daten entfernt. Deshalb
genügt es, ihr SQL auf dem aktuellen Stand auszuführen. Spätere Migrationen dürfen die
geschützten Tabellen dafür nicht verändern; ``spaetere_beruehren_nicht`` hält das fest.
"""

from __future__ import annotations

import importlib
import re
from pathlib import Path

from django.db import DatabaseError, connection, transaction
from django.db.migrations.operations import RunSQL

BACKEND = Path(__file__).resolve().parent.parent


def sperre(app: str, name: str) -> str:
    """``reverse_sql`` des einzigen ``RunSQL`` am Ende der Migration ``app.name``."""
    migration = importlib.import_module(f"{app}.migrations.{name}").Migration
    letzte = migration.operations[-1]
    assert isinstance(letzte, RunSQL), f"{app}.{name}: Sperre muss der letzte Schritt sein"
    return letzte.reverse_sql


def gesperrt(app: str, name: str, meldung: str) -> bool:
    """Ob die Sperre von ``app.name`` mit dem aktuellen Datenbestand die Rückmigration stoppt."""
    try:
        with transaction.atomic(), connection.cursor() as cursor:
            cursor.execute(sperre(app, name))
    except DatabaseError as error:
        assert re.search(meldung, str(error)), str(error)
        return True
    return False


def spaetere_beruehren_nicht(app: str, name: str, *muster: str) -> None:
    """Keine spätere Migration (irgendeines Bereichs) nennt eine der geschützten Tabellen."""
    nummer = int(name[:4])
    treffer = []
    for datei in sorted(BACKEND.glob("*/migrations/[0-9][0-9][0-9][0-9]_*.py")):
        if datei.parent.parent.name == app and int(datei.name[:4]) <= nummer:
            continue
        text = datei.read_text(encoding="utf-8").lower()
        treffer += [f"{datei.parent.parent.name}/{datei.name}" for m in muster if m in text]
    assert not treffer, treffer
