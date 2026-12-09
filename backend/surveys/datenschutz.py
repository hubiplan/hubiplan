"""Datenschutz-Steckbrief: Umfragen.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import NOBODY, Activity, register_activity

ACTIVITIES = (
    Activity(
        380,
        "surveys",
        "surveys",
        gettext_noop("Umfragen"),
        gettext_noop("Umfragen und Meinungsbilder, auf Wunsch anonym"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Teilnehmende Mitglieder"),
        gettext_noop("Antworten, bei nicht anonymen Umfragen mit Name"),
        NOBODY,
        gettext_noop(
            "Antworten nach der eingestellten Frist gelöscht, das Ergebnis bleibt als Zahl"
        ),
        jobs=("umfragen-stuendlich", "loeschfrist"),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
