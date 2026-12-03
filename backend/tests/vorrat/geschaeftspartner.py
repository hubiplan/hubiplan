"""Gemeinsame Testvoraussetzungen, vorher in test_geschaeftspartner.py."""

import pytest

JSON = "application/json"


@pytest.fixture
def club(orgs):
    return orgs["a"]


@pytest.fixture
def base(club):
    return f"/api/orgs/{club.pk}/billing/partners/"


@pytest.fixture
def c(api, board_a):
    return api(board_a)


def create(c, base, name="Getränke Beispiel GmbH", **extra):
    response = c.post(base, {"details": {"name": name}, **extra}, content_type=JSON)
    assert response.status_code == 201, response.content
    return response.json()
