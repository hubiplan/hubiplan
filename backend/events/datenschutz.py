"""Datenschutz-Steckbrief: Termine.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import NOBODY, Activity, register_activity

ACTIVITIES = (
    Activity(
        80,
        "events",
        "events",
        gettext_noop("Termine und Rückmeldungen"),
        gettext_noop("Planung von Terminen, Zu- und Absagen"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, Rückmeldung, Bemerkung"),
        NOBODY,
        gettext_noop("Bemerkungen mit den Mitgliedsdaten gelöscht"),
        jobs=("loeschfrist",),
    ),
    Activity(
        240,
        "rides",
        "rides",
        gettext_noop("Fahrgemeinschaften"),
        gettext_noop("Mitfahrten zu Terminen anbieten und finden"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, freie Plätze, Treffpunkt und Abfahrt, Mitfahrende, Gesuche"),
        gettext_noop("Mitglieder, die den Termin sehen"),
        gettext_noop("Mit den Mitgliedsdaten gelöscht"),
        jobs=("loeschfrist",),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
