"""Datenschutz-Steckbrief: Würden.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import Activity, register_activity

ACTIVITIES = (
    Activity(
        150,
        "honors",
        "honors",
        gettext_noop("Ehrungen und Vereinsgeschichte"),
        gettext_noop("Ehrungen, Würden und Chronik des Vereins"),
        gettext_noop("Art. 6 Abs. 1 lit. f DSGVO (Vereinsgeschichte)"),
        gettext_noop("Mitglieder und ehemalige Mitglieder"),
        gettext_noop("Name, Ehrung oder Würde, Jahr, Fotos mit Einwilligung"),
        gettext_noop("Öffentlichkeit, soweit in der Chronik auf der Webseite"),
        gettext_noop("Dauerhaft; Namen auf Widerspruch entfernt"),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
