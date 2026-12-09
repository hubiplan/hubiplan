"""Datenschutz-Steckbrief: Übungsbetrieb.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import NOBODY, Activity, register_activity

ACTIVITIES = (
    Activity(
        110,
        "training",
        "training",
        gettext_noop("Training und Anwesenheit"),
        gettext_noop(
            "Anwesenheit bei Übungsabenden und Trainings für Übungsleiterabrechnung und "
            "Zuschüsse; bei Sportschützen das Schießbuch als Nachweis für das waffenrechtliche "
            "Bedürfnis (§ 14 WaffG)"
        ),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, Anwesenheit; Schießtermine mit Disziplin, Waffenart und Kaliber"),
        gettext_noop("Schießsportverband und Waffenbehörde (Bestätigung auf Antrag)"),
        gettext_noop("nach zehn Jahren gelöscht, mit den Mitgliedsdaten früher"),
        jobs=("training-aufraeumen", "loeschfrist"),
    ),
    Activity(
        270,
        "punchcards",
        "punchcards",
        gettext_noop("Punktekarten"),
        gettext_noop("Zehner- und Punktekarten verkaufen und bei der Anwesenheit abstempeln"),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO, § 147 AO"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, Karte, Stempel, Guthaben, Zahlung"),
        NOBODY,
        gettext_noop("Mit den Mitgliedsdaten gelöscht; verkaufte Karten als Rechnung wie Belege"),
        jobs=("loeschfrist",),
    ),
    Activity(
        300,
        "shooting",
        "shooting",
        gettext_noop("Schießsport"),
        gettext_noop(
            "Schießbuch und Schießnachweis für das waffenrechtliche Bedürfnis, Schießscheiben "
            "mit Trefferbild, Vogelschießen"
        ),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO, § 14 WaffG"),
        gettext_noop("Sportschützen"),
        gettext_noop(
            "Name, Schießtermine, Disziplin, Waffenart, Kaliber, Ergebnisse, Scheibenfotos"
        ),
        gettext_noop("Waffenbehörde (Bestätigung auf Antrag des Mitglieds)"),
        gettext_noop("Schießbuch nach zehn Jahren gelöscht, mit den Mitgliedsdaten früher"),
        jobs=("training-aufraeumen", "loeschfrist"),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
