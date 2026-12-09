"""Datenschutz-Steckbrief: Meldungen.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import Activity, register_activity

ACTIVITIES = (
    Activity(
        330,
        "entries",
        "entries",
        gettext_noop("Ausschreibungen und Meldungen"),
        gettext_noop("Meldungen von Mannschaften und Teilnehmenden an Veranstalter"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Gemeldete Mitglieder"),
        gettext_noop("Name, Mannschaft, Aufgabe, Angaben der Ausschreibung"),
        gettext_noop("Veranstalter, an die gemeldet wird"),
        gettext_noop("Nach einem Jahr auf Name, Mannschaft und Aufgabe gekürzt"),
        jobs=("meldungen-kuerzen",),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
