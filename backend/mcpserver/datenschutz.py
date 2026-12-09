"""Datenschutz-Steckbrief: KI-Assistenten.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from access.modules import module_on
from core.datenschutz import (
    Activity,
    Connection,
    Risk,
    register_activity,
    register_connection,
    register_risk,
)

ACTIVITIES = (
    Activity(
        410,
        "mcp",
        "mcp",
        gettext_noop("KI-Assistenten"),
        gettext_noop(
            "Funktionsträger lassen einen KI-Assistenten Inhalte wie die Webseite als Entwurf "
            "bearbeiten"
        ),
        gettext_noop("Art. 6 Abs. 1 lit. f DSGVO"),
        gettext_noop("Funktionsträger; in den Inhalten genannte Personen"),
        gettext_noop("Inhalte, die die freigegebenen Werkzeuge lesen oder ändern"),
        gettext_noop("Anbieter des KI-Assistenten, den die Person verbindet"),
        gettext_noop(
            "Freigaben enden nach 30 Tagen, ungenutzt nach 14; beim Anbieter nach dessen "
            "Bedingungen"
        ),
        jobs=("ki-erneuerungen-aufraeumen",),
    ),
)


CONNECTIONS = (
    Connection(
        "ai",
        ("mcp",),
        gettext_noop("Anbieter des KI-Assistenten"),
        gettext_noop("je nach Anbieter, oft in den USA"),
        True,
        "",
        lambda org: module_on(org, "mcp"),
    ),
)


RISKS = (
    Risk(
        "ai",
        "mcp",
        gettext_noop("KI-Assistenten mit Zugriff auf Vereinsdaten"),
        gettext_noop("Neue Technologie; Anbieter oft außerhalb der EU"),
        lambda org: module_on(org, "mcp"),
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
    register_connection(*CONNECTIONS)
    register_risk(*RISKS)
