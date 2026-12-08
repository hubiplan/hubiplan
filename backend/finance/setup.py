"""Einrichtungspunkte dieses Bereichs für Einstellungen › Einrichtung (Konzept S-02).

Angemeldet in ``apps.py`` bei ``organizations.setup_status``.
"""

from __future__ import annotations

from access.catalog import FINANCE_VIEW
from access.modules import active_modules
from organizations.setup_status import counted, point


def points(org, perms: set[str]) -> dict[str, dict]:
    from finance.models import Account, Category, DonationSettings

    modules = active_modules(org)
    points: dict[str, dict] = {}
    finance = FINANCE_VIEW in perms and "finance" in modules
    if finance:
        points["/finanzen/einrichtung/konten"] = counted(
            True, Account.objects.filter(organization=org, is_active=True).count()
        )
        points["/finanzen/einrichtung/kategorien"] = counted(
            True, Category.objects.filter(organization=org, is_active=True).count()
        )
        if "donations" in modules:
            ds = DonationSettings.objects.filter(organization=org).first()
            enabled = bool(ds and ds.enabled)
            filled = bool(ds and ds.tax_office and ds.tax_number and ds.notice_date)
            # Pflicht nur, wenn der Verein Zuwendungsbestätigungen ausstellen will
            points["/finanzen/einrichtung/zuwendungen"] = point(enabled, filled)
    return points
