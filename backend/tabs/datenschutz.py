"""Datenschutz-Steckbrief: Verzehrkonto.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import NOBODY, Activity, register_activity

ACTIVITIES = (
    Activity(
        360,
        "tabs",
        "tabs",
        gettext_noop("Verzehrkonto"),
        gettext_noop("Strichliste für Getränke und Speisen, abgerechnet per Rechnung"),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO, § 147 AO"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, Striche mit Datum, Abrechnung"),
        NOBODY,
        gettext_noop("Striche mit den Mitgliedsdaten gelöscht; Rechnungen wie Belege"),
        jobs=("loeschfrist",),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
