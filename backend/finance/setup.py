"""Einrichtungspunkte dieses Bereichs für Einstellungen › Einrichtung (Konzept S-02).

Angemeldet in ``apps.py`` bei ``organizations.setup_status``.
"""

from __future__ import annotations

from access.catalog import BILLING_VIEW, FINANCE_VIEW
from organizations.setup_status import counted, point


def points(org, perms: set[str]) -> dict[str, dict]:
    from billing.models import BillingSettings, DunningLevel, FeeRate
    from finance.models import Account, Category, DonationSettings

    modules = set(org.enabled_modules or [])
    points: dict[str, dict] = {}
    finance = FINANCE_VIEW in perms and "finance" in modules
    billing = BILLING_VIEW in perms and "billing" in modules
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
    if billing:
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
