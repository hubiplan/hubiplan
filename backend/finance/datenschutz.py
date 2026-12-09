"""Datenschutz-Steckbrief: Kasse.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from access.modules import EXTRA_BY_ID, extra_available, extra_on, module_on
from core.datenschutz import (
    Activity,
    Connection,
    register_activity,
    register_connection,
    register_no_data,
)

ACTIVITIES = (
    Activity(
        40,
        "finance",
        "finance",
        gettext_noop("Buchführung und Kasse"),
        gettext_noop("Ordnungsgemäße Buchführung und Nachweis gegenüber dem Finanzamt"),
        gettext_noop("Art. 6 Abs. 1 lit. c DSGVO, § 147 AO"),
        gettext_noop("Mitglieder, Geschäftspartner, Spender"),
        gettext_noop("Namen in Buchungen und Belegen, Beträge, Kontoauszüge"),
        gettext_noop("Kassenprüfer, Steuerberater, Finanzamt"),
        gettext_noop("Belege nach 8 Jahren gelöscht, Bücher nach 10 Jahren anonymisiert"),
    ),
    Activity(
        60,
        "donations",
        "donations",
        gettext_noop("Spenden und Zuwendungsbestätigungen"),
        gettext_noop("Ausstellung von Zuwendungsbestätigungen nach amtlichem Muster"),
        gettext_noop("Art. 6 Abs. 1 lit. c DSGVO, § 50 EStDV"),
        gettext_noop("Spender"),
        gettext_noop("Name, Anschrift, Betrag, Datum der Zuwendung"),
        gettext_noop("Finanzamt bei Prüfungen"),
        gettext_noop("Wie Belege: 8 Jahre"),
    ),
)


def _bank(org) -> bool:
    extra = EXTRA_BY_ID["bank_access"]
    return module_on(org, "finance") and extra_available(extra) and extra_on(org, extra)


CONNECTIONS = (
    Connection(
        "fints",
        ("finance",),
        gettext_noop("Kreditinstitut des Vereins (Kontoabruf über FinTS)"),
        gettext_noop("wie das Kreditinstitut"),
        False,
        "",
        _bank,
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
    register_no_data("tax", "Buchführung und Kasse")
    register_no_data("grants", "Buchführung und Kasse")
    register_connection(*CONNECTIONS)
