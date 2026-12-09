"""Datenschutz-Steckbrief: Musik.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import NOBODY, Activity, register_activity, register_no_data

ACTIVITIES = (
    Activity(
        310,
        "performances",
        "performances",
        gettext_noop("Auftritte"),
        gettext_noop("Anfrage, Vertrag, Besetzung, Abrechnung und Auszahlung von Auftritten"),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO, § 147 AO"),
        gettext_noop("Mitwirkende, Ansprechpartner der Veranstalter"),
        gettext_noop("Name, Besetzung, Gage, Auszahlung, Kontakt des Veranstalters"),
        gettext_noop("Veranstalter des Auftritts; Kreditinstitut des Vereins bei Auszahlungen"),
        gettext_noop("Abrechnung und Auszahlung wie Belege; Mitwirkende mit den Mitgliedsdaten"),
        jobs=("loeschfrist",),
    ),
    Activity(
        320,
        "music",
        "music",
        gettext_noop("Musik"),
        gettext_noop("Musiker und Register, Proben, Abwesenheiten, Noten- und Instrumentenausgabe"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Musikerinnen und Musiker, auch Gäste"),
        gettext_noop("Name, Kontakt, Instrument, Abwesenheiten, ausgegebene Noten und Instrumente"),
        NOBODY,
        gettext_noop("Name und Kontakt der Musiker mit den Mitgliedsdaten geleert"),
        jobs=("loeschfrist",),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
    register_no_data("scores", "Notenbestand ohne Daten über Personen")
