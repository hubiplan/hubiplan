"""Einrichtungspunkte der Rechnungen für Einstellungen › Einrichtung (Konzept S-02).

Angemeldet in ``apps.py`` bei ``organizations.setup_status``.
"""

from __future__ import annotations

from access.catalog import BILLING_VIEW
from access.modules import module_on
from organizations import setup_status
from organizations.setup_status import counted, point

from .models import BillingSettings, DunningLevel, FeeRate


def points(org, perms: set[str]) -> dict[str, dict]:
    points: dict[str, dict] = {}
    if BILLING_VIEW not in perms or not module_on(org, "billing"):
        return points
    if org.keeps_members:
        points["/finanzen/einrichtung/beitraege"] = counted(
            True, FeeRate.objects.filter(organization=org).count()
        )
    points["/finanzen/einrichtung/mahnstufen"] = counted(
        True, DunningLevel.objects.filter(organization=org).count()
    )
    bs = BillingSettings.objects.filter(organization=org).first()
    points["/finanzen/einrichtung/rechnung"] = point(True, bool(bs and bs.account_id))
    return points


def register() -> None:

    setup_status.register("billing", points)
