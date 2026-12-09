"""Datenschutz-Steckbrief: Mitglieder.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import MEMBERS_SUBJECTS, Activity, Risk, register_activity, register_risk

ACTIVITIES = (
    Activity(
        10,
        "members",
        "members",
        gettext_noop("Mitgliederverwaltung"),
        gettext_noop("Begründung und Durchführung der Mitgliedschaft nach der Satzung"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO (Mitgliedschaft)"),
        MEMBERS_SUBJECTS,
        gettext_noop(
            "Name, Anschrift, Geburtsdatum, Kontaktdaten, Mitgliedsart, Eintritt und Austritt, "
            "Ämter, Zusatzfelder"
        ),
        gettext_noop(
            "Vorstand und berechtigte Funktionsträger; übergeordnete Verbände, soweit "
            "die Satzung eine Meldung vorsieht"
        ),
        gettext_noop(
            "Nach Ende der Mitgliedschaft und Ablauf der Löschfrist ({months} Monate) gelöscht; "
            "Name, Geburtsjahr und Mitgliedszeiten bleiben für die Vereinsgeschichte"
        ),
        jobs=("loeschfrist",),
    ),
    Activity(
        220,
        "awards",
        "awards",
        gettext_noop("Ehrungen und Jubiläen"),
        gettext_noop("Ehrungen am Mitglied, Jubiläen und Mitgliedsdauer"),
        gettext_noop("Art. 6 Abs. 1 lit. b und f DSGVO (Vereinsgeschichte)"),
        gettext_noop("Mitglieder und ehemalige Mitglieder"),
        gettext_noop("Name, Ehrung, Datum, Mitgliedszeiten"),
        gettext_noop("Übergeordneter Verband bei Ehrungen des Verbands"),
        gettext_noop("Dauerhaft als Vereinsgeschichte; auf Widerspruch gelöscht"),
    ),
)


RISKS = (
    Risk(
        "minors",
        "members",
        gettext_noop("Daten von Kindern und Jugendlichen"),
        gettext_noop("Besonders schutzbedürftige Betroffene (Erwägungsgrund 38 DSGVO)"),
        lambda org: _guardians(org),
    ),
)


def _guardians(org) -> bool:
    from .models import ContactPerson

    return ContactPerson.objects.filter(organization=org, is_guardian=True).exists()


def register() -> None:
    register_activity(*ACTIVITIES)
    register_risk(*RISKS)
