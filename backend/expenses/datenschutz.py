"""Datenschutz-Steckbrief: Auslagen.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import Activity, register_activity

ACTIVITIES = (
    Activity(
        50,
        "expenses",
        "expenses",
        gettext_noop("Auslagenerstattung"),
        gettext_noop("Erstattung von Auslagen der Mitglieder"),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO, § 147 AO"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, Kontoverbindung, Belege, Beträge"),
        gettext_noop("Kreditinstitut des Vereins, Kassenprüfer"),
        gettext_noop(
            "Ausgezahlt wie Belege und Bücher; abgelehnt: Belege und Bankverbindung nach 6 Monaten"
        ),
        jobs=("auslagen-aufraeumen",),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
