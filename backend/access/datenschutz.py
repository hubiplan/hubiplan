"""Datenschutz-Steckbrief: Mitarbeitende (Modul ``staff``).

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import Activity, register_activity

ACTIVITIES = (
    Activity(
        25,
        "staff",
        "staff",
        gettext_noop("Mitarbeitende"),
        gettext_noop(
            "Zugang hauptamtlicher Mitarbeitender, Honorarkräfte und Beauftragter ohne "
            "Mitgliedschaft zur Verwaltung, mit festgelegten Rechten"
        ),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO, § 26 BDSG"),
        gettext_noop("Mitarbeitende, Honorarkräfte, Freiwilligendienst, extern Beauftragte"),
        gettext_noop(
            "Name, dienstliche E-Mail-Adresse und Telefonnummer, Tätigkeit, Art, Zeitraum, "
            "Rollen; keine Verträge, Löhne oder Arbeitszeiten"
        ),
        gettext_noop("Rollenverwaltung des Vereins"),
        gettext_noop(
            "Ein Jahr nach dem Ende bleiben nur Name, Tätigkeit und Zeitraum; das Konto wird "
            "ohne anderen Zugang nach der üblichen Frist gelöscht"
        ),
        jobs=("mitarbeitende-aufraeumen",),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
