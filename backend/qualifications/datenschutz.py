"""Datenschutz-Steckbrief: Qualifikationen.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import Activity, register_activity

ACTIVITIES = (
    Activity(
        170,
        "qualifications",
        "qualifications",
        gettext_noop("Qualifikationen"),
        gettext_noop("Nachweis von Übungsleiter-, Trainer- und Sachkundescheinen"),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO"),
        gettext_noop("Mitglieder mit Qualifikation"),
        gettext_noop("Art der Qualifikation, Gültigkeit, Nachweis"),
        gettext_noop("Verband bei Zuschussanträgen"),
        gettext_noop("Mit den Mitgliedsdaten gelöscht"),
        jobs=("loeschfrist",),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
