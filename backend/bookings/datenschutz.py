"""Datenschutz-Steckbrief: Belegung.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import NOBODY, Activity, register_activity

ACTIVITIES = (
    Activity(
        290,
        "bookings",
        "bookings",
        gettext_noop("Belegung von Räumen, Anlagen und Material"),
        gettext_noop("Buchungen und Anfragen, auf Wunsch mit Rechnung"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Mitglieder und Anfragende"),
        gettext_noop("Name, Kontaktdaten, Zeitraum, Notiz, Rechnung"),
        NOBODY,
        gettext_noop("Notizen mit den Mitgliedsdaten geleert; Rechnungen wie Belege"),
        jobs=("loeschfrist",),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
