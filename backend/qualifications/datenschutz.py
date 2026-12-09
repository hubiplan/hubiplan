"""Datenschutz-Steckbrief: Qualifikationen.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import Activity, Risk, register_activity, register_risk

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


RISKS = (
    Risk(
        "conduct",
        "qualifications",
        gettext_noop("Einsicht in Führungszeugnisse"),
        gettext_noop(
            "Daten über Straftaten (Art. 10 DSGVO); HUBIplan speichert nur Tatsache und Datum "
            "der Einsicht"
        ),
        lambda org: _inspections(org),
    ),
)


def _inspections(org) -> bool:
    from .models import QualificationType

    return QualificationType.objects.filter(
        organization=org, inspection_only=True, is_archived=False
    ).exists()


def register() -> None:
    register_activity(*ACTIVITIES)
    register_risk(*RISKS)
