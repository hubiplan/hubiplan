"""Datenschutz-Steckbrief: Helferdienste.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import NOBODY, Activity, register_activity

ACTIVITIES = (
    Activity(
        120,
        "helpers",
        "helpers",
        gettext_noop("Helferdienste"),
        gettext_noop("Einteilung von Helferinnen und Helfern bei Veranstaltungen"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Mitglieder und Helfer ohne Mitgliedschaft"),
        gettext_noop("Name, Telefon, Schicht"),
        NOBODY,
        gettext_noop("Name und Telefon mit den Mitgliedsdaten gelöscht"),
        jobs=("loeschfrist",),
    ),
    Activity(
        230,
        "workhours",
        "workhours",
        gettext_noop("Arbeitsstunden"),
        gettext_noop("Pflichtstunden je Mitgliedsart und Ersatzbeitrag für fehlende Stunden"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO (Satzung, Beitragsordnung)"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, Soll- und geleistete Stunden, Ersatzbeitrag"),
        NOBODY,
        gettext_noop("Stunden wie die Helferdienste; Ersatzbeiträge als Rechnung wie Belege"),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
