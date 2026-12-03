"""Gemeinsame Testvoraussetzungen, vorher in test_umsatzsteuer.py."""

import datetime
from decimal import Decimal

import pytest

from core.tenancy import tenant_context
from finance.models import Account, Booking, Category

DAY = datetime.date(2026, 2, 10)


@pytest.fixture
def club(orgs):
    club = orgs["a"]
    club.enabled_modules = ["finance", "members", "billing", "tax"]
    club.tax_areas_enabled = True
    club.save()
    return club


@pytest.fixture
def c(api, board_a):
    return api(board_a)


class Kasse:
    def __init__(self, org):
        self.org = org
        self.number = 0
        with tenant_context(org.pk):
            self.account = Account.objects.create(
                organization=org, name="Kasse", kind="cash", opening_date=datetime.date(2020, 1, 1)
            )
            self.cats = {
                area: Category.objects.create(
                    organization=org, name=f"Bereich {area or 'ohne'}", tax_area=area
                )
                for area in ("ideal", "assets", "purpose", "business", "")
            }

    def buchen(self, area, amount, rate, kind="income", day=DAY, share=100, cancels=None):
        self.number += 1
        with tenant_context(self.org.pk):
            return Booking.objects.create(
                organization=self.org,
                year=day.year,
                number=self.number,
                date=day,
                kind=kind,
                amount=Decimal(amount),
                account=self.account,
                category=self.cats[area],
                text="Testbuchung",
                vat_rate=rate,
                input_tax_share=share,
                cancels=cancels,
            )


def get(c, org, **params):
    resp = c.get(f"/api/orgs/{org.pk}/finance/vat/", {"jahr": 2026, **params})
    assert resp.status_code == 200, resp.content
    return resp.json()


def lines(data):
    return {line["code"]: line for line in data["lines"]}
