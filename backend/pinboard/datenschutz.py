"""Datenschutz-Steckbrief: Pinnwand.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import Activity, register_activity

ACTIVITIES = (
    Activity(
        370,
        "pinboard",
        "pinboard",
        gettext_noop("Pinnwand"),
        gettext_noop("Kurze Neuigkeiten mit Foto im Mitgliederbereich und in der App"),
        gettext_noop("Art. 6 Abs. 1 lit. b und f DSGVO"),
        gettext_noop("Mitglieder, Verfasser, Abgebildete"),
        gettext_noop("Text, Foto, Verfasser, gelesen von"),
        gettext_noop("Mitglieder mit Zugang"),
        gettext_noop(
            "30 Tage nach dem Ende der Anzeige gelöscht, Beiträge ohne Ende nach einem Jahr"
        ),
        jobs=("pinnwand-aufraeumen",),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
