"""Datenschutz-Steckbrief: Benutzerkonten.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import Activity, register_activity

ACTIVITIES = (
    Activity(
        190,
        "accounts",
        "",
        gettext_noop("Benutzerkonten und Anmeldung"),
        gettext_noop("Zugang zu HUBIplan, Mitgliederbereich und App"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO, Art. 32 DSGVO"),
        gettext_noop("Mitglieder und Funktionsträger mit Zugang"),
        gettext_noop("Anmelde-E-Mail, Passkeys, Zwei-Faktor-Daten, Geräte, Anmeldezeitpunkte"),
        gettext_noop("Betreiber der HUBIplan-Instanz (Hosting)"),
        gettext_noop("90 Tage nach Ende des letzten Zugangs gelöscht; Geräte nach 180 Tagen"),
        jobs=("konten-aufraeumen", "geraete-aufraeumen", "anmeldelinks-aufraeumen"),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
