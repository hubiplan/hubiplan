"""Datenschutz-Steckbrief: Anmeldungen.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import NOBODY, Activity, register_activity

ACTIVITIES = (
    Activity(
        90,
        "registrations",
        "registrations",
        gettext_noop("Anmeldungen zu Veranstaltungen"),
        gettext_noop("Anmeldung, Teilnahmegebühr und Einlass bei Veranstaltungen"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Teilnehmende, auch Gäste"),
        gettext_noop("Name, Kontaktdaten, Antworten auf Fragen, Zahlung, Einlass"),
        NOBODY,
        gettext_noop("Nach der Veranstaltung und dem Zahlungsnachweis wie Belege"),
        jobs=("anmeldungen-aufraeumen", "loeschfrist"),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
