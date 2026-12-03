"""Gemeinsame Testvoraussetzungen, vorher in test_gesamtaudit_1111_abschluss.py."""

import pytest

from tests.factories import give_role, make_user

JSON = "application/json"


@pytest.fixture(autouse=True)
def _private(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"


@pytest.fixture
def club(orgs):
    club = orgs["a"]
    club.enabled_modules = ["finance", "members", "billing"]
    club.save()
    return club


@pytest.fixture
def fin(club):
    return f"/api/orgs/{club.pk}/finance"


@pytest.fixture
def vorstand(api, board_a):
    return api(board_a)


@pytest.fixture
def kasse(api, club):
    user = make_user("kasse@example.org")
    give_role(user, club, ["finance.view", "finance.edit"], name="Kassierer")
    return api(user)


@pytest.fixture
def setup(vorstand, fin):
    bank = vorstand.post(
        f"{fin}/accounts/", {"name": "Girokonto", "opening_date": "2024-01-01"}, content_type=JSON
    ).json()["id"]
    cat = vorstand.post(
        f"{fin}/categories/", {"name": "Spenden", "kind": "income"}, content_type=JSON
    ).json()["id"]
    booking = vorstand.post(
        f"{fin}/bookings/",
        {
            "date": "2024-06-01",
            "kind": "income",
            "amount": "20",
            "account": bank,
            "category": cat,
            "text": "Spende Sommerfest",
        },
        content_type=JSON,
    )
    assert booking.status_code == 201, booking.content
    return {"bank": bank, "cat": cat, "booking": booking.json()["id"]}


def _close(client, fin):
    resp = client.post(f"{fin}/closings/", {"year": 2024}, content_type=JSON)
    assert resp.status_code == 201, resp.content
