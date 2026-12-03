"""Gemeinsame Testvoraussetzungen, vorher in test_zuwendungen.py."""

import datetime

import pytest

from core.tenancy import tenant_context
from finance.models import DonationSettings
from tests.vorrat.m9_billing import JSON, c, club, setup  # noqa: F401

SETTINGS = {
    "enabled": True,
    "purposes": "des traditionellen Brauchtums einschließlich des Schützenwesens",
    "notice": "exemption",
    "tax_office": "Neuss",
    "tax_number": "122/5701/0000",
    "assessment_period": "2022 bis 2024",
    "place": "Neuss",
}


@pytest.fixture(autouse=True)
def _private(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"


def register(org, value=True):
    """Schalter „steuerbegünstigt mit eigenem Bescheid“."""
    with tenant_context(org.pk):
        DonationSettings.objects.update_or_create(organization=org, defaults={"enabled": value})


@pytest.fixture
def ev(club, setup):
    register(club)
    return f"/api/orgs/{club.pk}/finance"


@pytest.fixture
def ready(ev, c):
    today = datetime.date.today()
    data = {**SETTINGS, "notice_date": (today - datetime.timedelta(days=400)).isoformat()}
    resp = c.put(f"{ev}/donation-settings/", data, content_type=JSON)
    assert resp.status_code == 200, resp.json()
    assert resp.json()["problems"] == []
    return ev


def donate(c, fin, **extra):
    data = {
        "date": f"{datetime.date.today().year}-01-15",
        "amount": "100.00",
        "donor_name": "Max Muster",
        "donor_address": "Musterweg 1\n41468 Neuss",
        **extra,
    }
    resp = c.post(f"{fin}/donations/", data, content_type=JSON)
    assert resp.status_code == 201, resp.json()
    return resp.json()
