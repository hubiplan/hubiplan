"""Datenschutz-Steckbrief: Bestellungen.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import NOBODY, Activity, register_activity

ACTIVITIES = (
    Activity(
        350,
        "orders",
        "orders",
        gettext_noop("Sammelbestellungen"),
        gettext_noop("Sammelbestellungen und Größenabfragen, Abrechnung per Rechnung"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Bestellende Mitglieder"),
        gettext_noop("Name, Artikel, Größe, Menge, Betrag"),
        NOBODY,
        gettext_noop(
            "Zwei Jahre nach der Bestellfrist gelöscht, mit den Mitgliedsdaten früher; "
            "Rechnungen wie Belege"
        ),
        jobs=("bestellungen-aufraeumen", "loeschfrist"),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
