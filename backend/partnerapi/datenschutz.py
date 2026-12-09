"""Datenschutz-Steckbrief: API für andere Programme.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import MEMBERS_SUBJECTS, Activity, register_activity

ACTIVITIES = (
    Activity(
        180,
        "api",
        "api",
        gettext_noop("Weitergabe über die API für andere Programme"),
        gettext_noop(
            "Abgleich mit angebundenen Programmen, zum Beispiel Verbandssoftware oder "
            "Fachsoftware, über einzeln freigegebene API-Zugänge"
        ),
        gettext_noop(
            "Art. 6 Abs. 1 lit. b oder f DSGVO; bei Dienstleistern Vertrag nach Art. 28 DSGVO"
        ),
        MEMBERS_SUBJECTS,
        gettext_noop(
            "Je Zugang gewählt: Name, Geburtsdatum, Mitgliedsnummer, Kontakt und Anschrift, "
            "Mitgliedschaft, Untereinheiten, Ehrungen, Qualifikationen"
        ),
        gettext_noop(
            "Die an den API-Zugängen benannten Geschäftspartner (Einstellungen › API-Zugänge)"
        ),
        gettext_noop(
            "Abrufprotokoll 90 Tage; beim Empfänger nach dessen Vertrag oder Rechtsgrundlage"
        ),
        jobs=("api-protokoll-aufraeumen",),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
