"""Einrichtungspunkte dieses Bereichs für Einstellungen › Einrichtung (Konzept S-02).

Angemeldet in ``apps.py`` bei ``organizations.setup_status``.
"""

from __future__ import annotations

from access.catalog import EVENTS_EDIT
from access.modules import module_on
from organizations.setup_status import counted


def points(org, perms: set[str]) -> dict[str, dict]:
    from events.models import EventCategory

    if EVENTS_EDIT not in perms or not module_on(org, "events"):
        return {}
    return {
        "/termine/einrichtung/kategorien": counted(
            False, EventCategory.objects.filter(organization=org, is_active=True).count()
        )
    }
