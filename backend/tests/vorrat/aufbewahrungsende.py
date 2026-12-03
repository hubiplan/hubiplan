"""Gemeinsame Testvoraussetzungen, vorher in test_aufbewahrungsende.py."""

import datetime

import pytest
from django.core.files.uploadedfile import SimpleUploadedFile
from django.utils import timezone

from finance import retention
from tests.vorrat.e_rechnung import UBL
from tests.vorrat.m9_billing import JSON, c, club, setup  # noqa: F401


@pytest.fixture(autouse=True)
def _private(settings, tmp_path, monkeypatch):
    settings.PRIVATE_ROOT = tmp_path / "private"
    # Diese Tests behandeln tatsächlich 2025 entstandene Belege und Bücher.
    # Nachträge in späteren Jahren werden gesondert in test_gobd_sicherung geprüft.
    instant = timezone.make_aware(datetime.datetime(2025, 12, 31, 23, 58))
    monkeypatch.setattr(timezone, "now", lambda: instant)


@pytest.fixture
def fin(club):
    return f"/api/orgs/{club.pk}/finance"


def heute(monkeypatch, day):
    monkeypatch.setattr(retention, "_today", lambda: day)


@pytest.fixture
def jahr2025(c, fin, setup, monkeypatch):
    instant = timezone.make_aware(datetime.datetime(2025, 12, 31, 23, 58))
    monkeypatch.setattr(timezone, "now", lambda: instant)
    resp = c.post(
        f"{fin}/bookings/",
        {
            "date": "2025-03-01",
            "kind": "income",
            "amount": "25",
            "account": setup["bank"],
            "category": setup["cat"],
            "text": "Spende Erika Musterfrau",
            "counterparty": "Erika Musterfrau",
            "reference": "RE-4711",
        },
        content_type=JSON,
    )
    assert resp.status_code == 201, resp.json()
    booking = resp.json()["id"]
    up = c.post(
        f"{fin}/bookings/{booking}/receipts/",
        {"file": SimpleUploadedFile("rechnung.xml", UBL, content_type="text/xml")},
    )
    assert up.status_code == 201, up.json()
    # Abschluss erst im Folgejahr: Bücherfrist beginnt damit ein Jahr später.
    closing_time = timezone.make_aware(datetime.datetime(2026, 1, 1, 0, 1))
    monkeypatch.setattr(timezone, "now", lambda: closing_time)
    response = c.post(f"{fin}/closings/", {"year": 2025}, content_type=JSON)
    assert response.status_code == 201, response.json()
    return booking


def retention_of(c, fin, year=2025):
    years = {y["year"]: y for y in c.get(f"{fin}/closings/").json()["years"]}
    return years[year]["retention"]
