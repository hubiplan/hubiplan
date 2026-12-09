"""Datenschutz-Steckbrief: Wettbewerbe.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import Activity, register_activity

ACTIVITIES = (
    Activity(
        160,
        "competitions",
        "competitions",
        gettext_noop("Wettbewerbe und Ergebnisse"),
        gettext_noop("Durchführung von Wettbewerben und Veröffentlichung der Ergebnisse"),
        gettext_noop("Art. 6 Abs. 1 lit. b und f DSGVO"),
        gettext_noop("Teilnehmende"),
        gettext_noop("Name, Mannschaft, Ergebnisse"),
        gettext_noop("Verband, Öffentlichkeit bei veröffentlichten Ergebnissen"),
        gettext_noop("Dauerhaft als Vereinsgeschichte; Namen auf Widerspruch entfernt"),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
