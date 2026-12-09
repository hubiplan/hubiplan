"""Datenschutz-Steckbrief: Geschäftspartner.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import NOBODY, Activity, register_activity

ACTIVITIES = (
    Activity(
        70,
        "partners",
        "",
        gettext_noop("Geschäftspartner"),
        gettext_noop("Zusammenarbeit mit Lieferanten, Dienstleistern und Sponsoren"),
        gettext_noop("Art. 6 Abs. 1 lit. b und f DSGVO"),
        gettext_noop("Ansprechpartner von Geschäftspartnern"),
        gettext_noop("Name, Funktion, Kontaktdaten, Vereinbarungen"),
        NOBODY,
        gettext_noop("Bis zum Ende der Zusammenarbeit; Belege wie in der Buchführung"),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
