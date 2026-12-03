"""Gemeinsame Testvoraussetzungen, vorher in test_zuwendung_quellbuchung.py."""

import pytest
from django.utils import timezone

from core.tenancy import tenant_context
from finance.models import Donation
from tests.vorrat.m9_billing import JSON, c, club, setup  # noqa: F401
from tests.vorrat.zuwendungen import ready  # noqa: F401


@pytest.fixture
def source(ready, c, club, setup):
    category = c.post(
        f"{ready}/categories/",
        {"name": "Erfundene Spenden", "kind": "income", "donations": True},
        content_type=JSON,
    ).json()["id"]
    response = c.post(
        f"{ready}/bookings/",
        {
            "date": timezone.localdate().isoformat(),
            "kind": "income",
            "amount": "100.00",
            "account": setup["bank"],
            "category": category,
            "text": "Erfundene Spende",
            "counterparty": "Paula Prüfperson",
        },
        content_type=JSON,
    )
    assert response.status_code == 201, response.json()
    booking = response.json()
    imported = c.post(
        f"{ready}/donations/import/", {"year": timezone.localdate().year}, content_type=JSON
    )
    assert imported.status_code == 200 and imported.json()["created"] == 1
    with tenant_context(club.pk):
        donation = Donation.objects.get(booking_id=booking["id"])
    assert (
        c.patch(
            f"{ready}/donations/{donation.pk}/",
            {"donor_address": "Erfundener Weg 1\n12345 Musterstadt"},
            content_type=JSON,
        ).status_code
        == 200
    )
    return {"booking": booking, "donation": donation.pk}


def issue(c, ready, source):
    response = c.post(
        f"{ready}/donation-statements/", {"donations": [source["donation"]]}, content_type=JSON
    )
    assert response.status_code == 201, response.json()
    return response.json()
