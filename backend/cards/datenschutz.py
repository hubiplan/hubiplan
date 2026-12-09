"""Datenschutz-Steckbrief: Mitgliedsausweise.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from access.modules import EXTRA_BY_ID, extra_available, extra_on, module_on
from core.datenschutz import Activity, Connection, register_activity, register_connection

ACTIVITIES = (
    Activity(
        210,
        "cards",
        "cards",
        gettext_noop("Mitgliedsausweise"),
        gettext_noop("Digitaler Ausweis mit QR-Code und Prüfseite, auf Wunsch in der Wallet"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, Mitgliedsnummer, Foto, Gültigkeit, Kennung im QR-Code"),
        gettext_noop("Wer den QR-Code prüft, sieht Name, Foto und Gültigkeit"),
        gettext_noop(
            "Nach dem Löschen der Mitgliedsdaten ungültig; die Prüfseite zeigt dann nichts mehr"
        ),
        jobs=("loeschfrist",),
    ),
)


def _wallet(org) -> bool:
    extra = EXTRA_BY_ID["wallet"]
    return module_on(org, "cards") and extra_available(extra) and extra_on(org, extra)


CONNECTIONS = (
    Connection(
        "wallet",
        ("cards",),
        gettext_noop("Apple und Google (Ausweis in der Wallet, auf Wunsch des Mitglieds)"),
        gettext_noop("Irland, Konzerne in den USA"),
        True,
        "https://policies.google.com/privacy, https://www.apple.com/legal/privacy/",
        _wallet,
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
    register_connection(*CONNECTIONS)
