"""Datenschutz-Steckbrief: Beiträge und Rechnungen.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import Activity, register_activity

ACTIVITIES = (
    Activity(
        30,
        "fees",
        "billing",
        gettext_noop("Beiträge, Rechnungen und Lastschrift"),
        gettext_noop("Erhebung der Beiträge und Gebühren, Einzug per SEPA-Lastschrift"),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO, § 147 AO"),
        gettext_noop("Mitglieder, Zahler von Haushalten, Kunden"),
        gettext_noop("Name, Anschrift, Kontoverbindung, Mandatsreferenz, Beträge, Zahlungsstand"),
        gettext_noop("Kreditinstitut des Vereins, Steuerberater, Finanzamt bei Prüfungen"),
        gettext_noop(
            "Rechnungen 8 Jahre, SEPA-Mandate mit den Büchern; danach Kontodaten anonymisiert"
        ),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
