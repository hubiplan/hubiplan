"""Gemeinsame Testvoraussetzungen, vorher in test_veranstaltungen.py."""

import pytest

JSON = "application/json"


@pytest.fixture(autouse=True)
def _private(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"


@pytest.fixture
def club(orgs):
    club = orgs["a"]
    club.enabled_modules = ["finance", "members", "billing", "events"]
    club.save()
    return club


@pytest.fixture
def fin(club):
    return f"/api/orgs/{club.pk}/finance"


@pytest.fixture
def c(api, board_a):
    return api(board_a)


@pytest.fixture
def fest(c, fin):
    series = c.post(f"{fin}/series/", {"name": "Schützenfest"}, content_type=JSON)
    assert series.status_code == 201, series.json()
    resp = c.post(
        f"{fin}/projects/",
        {
            "name": "Schützenfest 2025",
            "starts_on": "2025-08-23",
            "ends_on": "2025-08-25",
            "series": series.json()["id"],
        },
        content_type=JSON,
    )
    assert resp.status_code == 201, resp.json()
    return resp.json()
