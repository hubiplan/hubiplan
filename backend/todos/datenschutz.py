"""Datenschutz-Steckbrief: Aufgaben.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import NOBODY, Activity, register_activity

ACTIVITIES = (
    Activity(
        250,
        "todos",
        "todos",
        gettext_noop("Aufgaben"),
        gettext_noop("Eigene und geteilte Aufgaben der Funktionsträger mit Frist und Erinnerung"),
        gettext_noop("Art. 6 Abs. 1 lit. b und f DSGVO"),
        gettext_noop("Funktionsträger; in Aufgaben genannte Personen"),
        gettext_noop("Titel, Beschreibung, Zuständige, Fristen, Anhänge"),
        NOBODY,
        gettext_noop(
            "Gelöschte Aufgaben nach 30 Tagen endgültig entfernt; persönliche Aufgaben mit "
            "dem Benutzerkonto"
        ),
        jobs=("todos-purge", "todos-completed"),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
