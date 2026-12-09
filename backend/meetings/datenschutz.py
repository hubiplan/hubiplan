"""Datenschutz-Steckbrief: Versammlungen.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import Activity, register_activity

ACTIVITIES = (
    Activity(
        100,
        "meetings",
        "meetings",
        gettext_noop("Versammlungen"),
        gettext_noop("Einladung, Anwesenheit, Abstimmungen und Protokoll nach der Satzung"),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, Anwesenheit, Vollmachten, Wortmeldungen im Protokoll"),
        gettext_noop("Registergericht (Protokollauszug bei Vorstandswahlen)"),
        gettext_noop("Protokolle dauerhaft als Vereinsunterlage"),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
