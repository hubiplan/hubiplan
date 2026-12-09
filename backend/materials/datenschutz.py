"""Datenschutz-Steckbrief: Material.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import NOBODY, Activity, register_activity, register_no_data

ACTIVITIES = (
    Activity(
        280,
        "material",
        "material",
        gettext_noop("Material und Ausleihe"),
        gettext_noop("Materialbestand verwalten und an Mitglieder oder Gäste ausleihen"),
        gettext_noop("Art. 6 Abs. 1 lit. b und f DSGVO"),
        gettext_noop("Mitglieder und Gäste, die etwas ausleihen"),
        gettext_noop("Name, Gegenstand, Ausgabe, Rückgabefrist, Standort beim Mitglied"),
        NOBODY,
        gettext_noop(
            "Keine feste Frist für Ausleihen; gelöschtes Material nach 30 Tagen endgültig entfernt"
        ),
        jobs=("materials-purge",),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
    register_no_data("infrastructure", "Räume und Anlagen ohne Personen; Buchungen unter Belegung")
