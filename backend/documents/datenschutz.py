"""Datenschutz-Steckbrief: Dokumente.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import Activity, register_activity

ACTIVITIES = (
    Activity(
        390,
        "docs",
        "docs",
        gettext_noop("Dokumente"),
        gettext_noop("Ablage von Vereinsunterlagen mit Freigaben"),
        gettext_noop("Art. 6 Abs. 1 lit. b, c und f DSGVO je nach Unterlage"),
        gettext_noop("In Unterlagen genannte Personen"),
        gettext_noop("Inhalt der abgelegten Dateien"),
        gettext_noop("Personen und Rollen, für die ein Ordner freigegeben ist"),
        gettext_noop("Keine feste Frist; der Papierkorb wird nach 30 Tagen geleert"),
        jobs=("dokumente-aufraeumen",),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
