"""Gemeinsame Testvoraussetzungen, vorher in test_pauschalen_reste.py."""

import datetime
from decimal import Decimal

from django.utils import timezone

from core.tenancy import tenant_context
from finance.models import Account, Booking, Category
from organizations.models import Department
from tests.factories import make_member
from tests.vorrat.music import JSON, c  # noqa: F401


def _tax(org):
    org.enabled_modules = sorted({*(org.enabled_modules or []), "finance", "members", "tax"})
    org.save()


def report(c, org):
    resp = c.get(f"/api/orgs/{org.pk}/finance/allowances/", {"jahr": timezone.localdate().year})
    assert resp.status_code == 200, resp.content
    return resp.json()


def _zahlung(org, membership, amount, allowance="trainer"):
    with tenant_context(org.pk):
        account = Account.objects.create(
            organization=org, name="Kasse", kind="cash", opening_date=datetime.date(2020, 1, 1)
        )
        cat = Category.objects.create(organization=org, name="Übungsleiter")
        day = timezone.localdate()
        return Booking.objects.create(
            organization=org,
            year=org.fiscal_year_of(day),
            number=Booking.objects.filter(organization=org).count() + 1,
            date=day,
            kind="expense",
            amount=Decimal(amount),
            account=account,
            category=cat,
            text="Übungsleitervergütung",
            membership=membership,
            allowance=allowance,
        )


def untereinheiten_zusammenzaehlen(c, club):
    """Verein zählt Verein und Untereinheit je Person zusammen, die Untereinheit sieht ihre
    eigene Kasse (auch für test_az04_pauschalen_untereinheiten)."""
    _tax(club)
    unit = Department.objects.create(organization=club, name="Spielmannszug", founding_year=1980)
    resp = c.patch(
        f"/api/orgs/{club.pk}/departments/{unit.pk}/", {"own_workspace": True}, content_type=JSON
    )
    assert resp.status_code == 200, resp.json()
    unit.refresh_from_db()
    unit.enabled_modules = sorted({*(unit.enabled_modules or []), "finance", "tax"})
    unit.save()
    erika = make_member(club, "Erika", "Musterfrau")
    limit = Decimal("2000")
    _zahlung(club, erika, limit)
    _zahlung(unit, erika, limit)
    data = report(c, club)
    assert data["units"] == ["Spielmannszug"]
    person = next(p for p in data["people"] if p["membership"] == erika.pk)
    assert Decimal(person["kinds"][0]["total"]) == 2 * limit
    assert person["kinds"][0]["status"] == "over"
    assert {b["unit"] for b in person["bookings"]} == {"", "Spielmannszug"}
    # Die Untereinheit sieht nur ihre eigene Kasse und den Hinweis, wo sie mitzählt
    own = report(c, unit)
    assert own["counted_at"] == club.name
    assert Decimal(own["people"][0]["kinds"][0]["total"]) == limit
