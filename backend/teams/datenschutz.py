"""Datenschutz-Steckbrief: Mannschaften.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import Activity, register_activity

ACTIVITIES = (
    Activity(
        260,
        "teams",
        "teams",
        gettext_noop("Mannschaften"),
        gettext_noop(
            "Kader, Trainer und Trainingszeiten je Saison, Zu- und Absagen, Verfügbarkeit"
        ),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Spielerinnen und Spieler, Trainer, Betreuer"),
        gettext_noop(
            "Name, Rolle in der Mannschaft, Zu- und Absagen mit Bemerkung, Verfügbarkeit an "
            "angefragten Terminen"
        ),
        gettext_noop("Trainer und Betreuer der Mannschaft"),
        gettext_noop(
            "Bemerkungen zu Zu- und Absagen nach Saisonende gelöscht, Verfügbarkeitsabfragen 90 "
            "Tage nach dem letzten Termin; mit den Mitgliedsdaten entfernt"
        ),
        jobs=("spiele-bemerkungen-loeschen", "loeschfrist"),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
