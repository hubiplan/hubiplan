"""Einrichtungspunkte dieses Bereichs für Einstellungen › Einrichtung (Konzept S-02).

Angemeldet in ``apps.py`` bei ``organizations.setup_status``.
"""

from __future__ import annotations

from access.catalog import SETTINGS_VIEW
from organizations.setup_status import counted


def points(org, perms: set[str]) -> dict[str, dict]:
    from .access import EDITORS
    from .models import Place

    if SETTINGS_VIEW in perms or EDITORS & perms:
        return {
            "/einstellungen/orte": counted(
                False, Place.objects.filter(organization=org, is_active=True).count()
            )
        }
    return {}
