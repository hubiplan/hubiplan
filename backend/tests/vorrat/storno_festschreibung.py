"""Gemeinsame Testvoraussetzungen, vorher in test_storno_festschreibung.py."""

import pytest
from django.utils import timezone

from finance.models import Booking
from tests.vorrat.m9_billing import c, club  # noqa: F401

JSON = "application/json"


def heute():
    # Bei jedem Aufruf neu: ein Lauf über Mitternacht darf kein altes Datum vergleichen
    return timezone.localdate()


@pytest.fixture
def fin(club):
    return f"/api/orgs/{club.pk}/finance"


def book(c, fin, **data):
    payload = {"date": heute().isoformat(), "kind": "income", "amount": "100.00", "text": "Test"}
    payload.update(data)
    resp = c.post(f"{fin}/bookings/", payload, content_type=JSON)
    assert resp.status_code == 201, resp.json()
    return Booking.objects.get(pk=resp.json()["id"])
