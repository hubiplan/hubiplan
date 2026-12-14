"""Datenschutz-Steckbrief: Rundschreiben.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import Activity, register_activity

ACTIVITIES = (
    Activity(
        130,
        "circulars",
        "circulars",
        gettext_noop("Rundschreiben und Glückwünsche"),
        gettext_noop("Information der Mitglieder per Mail, Brief und App"),
        gettext_noop("Art. 6 Abs. 1 lit. b und f DSGVO"),
        gettext_noop("Mitglieder"),
        gettext_noop(
            "Name, Anschrift, Mailadresse, Geburtstag und Jubiläum bei Glückwünschen, Zeitpunkt "
            "des ersten Öffnens im Mitgliederbereich oder in der App (Lesebestätigung)"
        ),
        gettext_noop(
            "Mail-Dienst der Instanz; Briefdienstleister (LetterXpress), wenn die Einheit den "
            "Briefversand eingerichtet hat"
        ),
        gettext_noop(
            "Mailtexte im Postausgang nach {outbox_days} Tagen geleert; Empfängerdaten mit den "
            "Mitgliedsdaten gelöscht"
        ),
        jobs=("postausgang-aufraeumen", "verteiler-eingaenge-aufraeumen", "loeschfrist"),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
