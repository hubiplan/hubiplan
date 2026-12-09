"""Datenschutz-Steckbrief: Mitgliedsanträge.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import NOBODY, Activity, register_activity

ACTIVITIES = (
    Activity(
        20,
        "admission",
        "members",
        gettext_noop("Mitgliedsanträge"),
        gettext_noop("Aufnahme neuer Mitglieder, auch über den Online-Antrag"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO (Anbahnung der Mitgliedschaft)"),
        gettext_noop("Antragsteller, Erziehungsberechtigte"),
        gettext_noop("Angaben des Antrags, Unterschrift, gegebenenfalls SEPA-Mandat"),
        NOBODY,
        gettext_noop(
            "Angaben nach der Antragsfrist entfernt, das PDF mit den Mitgliedsdaten gelöscht"
        ),
        jobs=("mitgliedsantraege-aufraeumen", "loeschfrist"),
    ),
    Activity(
        21,
        "prospects",
        "members",
        gettext_noop("Interessenten und Probetraining"),
        gettext_noop("Einladung und Erinnerung zum Probetraining, Angebot der Mitgliedschaft"),
        gettext_noop("Art. 6 Abs. 1 lit. a DSGVO (Einwilligung)"),
        gettext_noop("Interessenten"),
        gettext_noop("Name, E-Mail, Telefon, Geburtsjahr, Interesse, Probetermine"),
        NOBODY,
        gettext_noop(
            "Sechs Monate nach dem letzten Kontakt gelöscht, nach Abschluss nach 30 Tagen"
        ),
        jobs=("interessenten-erinnern",),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
