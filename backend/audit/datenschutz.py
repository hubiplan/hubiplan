"""Datenschutz-Steckbrief: Änderungsprotokoll.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import MEMBERS_SUBJECTS, Activity, register_activity

ACTIVITIES = (
    Activity(
        200,
        "audit",
        "",
        gettext_noop("Änderungsprotokoll und Sicherungen"),
        gettext_noop("Nachvollziehbarkeit von Änderungen, Wiederherstellung"),
        gettext_noop("Art. 6 Abs. 1 lit. c und f DSGVO, Art. 32 DSGVO"),
        MEMBERS_SUBJECTS,
        gettext_noop("Geänderte Werte, Bearbeiter, Zeitpunkt; Sicherungskopien aller Daten"),
        gettext_noop("Betreiber der HUBIplan-Instanz (Hosting)"),
        gettext_noop(
            "Inhalte zu einer Person mit deren Löschung geleert; Sicherungen nach {backup_days} "
            "Tagen"
        ),
        jobs=("rueckgaengig-aufraeumen", "loeschfrist"),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
