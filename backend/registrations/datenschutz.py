"""Datenschutz-Steckbrief: Anmeldungen.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import NOBODY, Activity, Risk, register_activity, register_risk

ACTIVITIES = (
    Activity(
        90,
        "registrations",
        "registrations",
        gettext_noop("Anmeldungen zu Veranstaltungen"),
        gettext_noop("Anmeldung, Teilnahmegebühr und Einlass bei Veranstaltungen"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Teilnehmende, auch Gäste"),
        gettext_noop("Name, Kontaktdaten, Antworten auf Fragen, Zahlung, Einlass"),
        NOBODY,
        gettext_noop("Nach der Veranstaltung und dem Zahlungsnachweis wie Belege"),
        jobs=("anmeldungen-aufraeumen", "loeschfrist"),
    ),
)


RISKS = (
    Risk(
        "health",
        "registrations",
        gettext_noop("Gesundheitsdaten bei Anmeldungen (Allergien, Unverträglichkeiten)"),
        gettext_noop("Besondere Kategorie personenbezogener Daten nach Art. 9 DSGVO"),
        lambda org: _health_questions(org),
    ),
)


def _health_questions(org) -> bool:
    from .models import Question

    return Question.objects.filter(organization=org, kind=Question.Kind.HEALTH).exists()


def register() -> None:
    register_activity(*ACTIVITIES)
    register_risk(*RISKS)
