"""Gemeinsame Testvoraussetzungen, vorher in test_partnerapi.py."""

from __future__ import annotations

import datetime
import json

import pytest
from django.utils import timezone

from tests.factories import give_role, make_user

JSON = "application/json"


ALL = [
    "einheit.lesen",
    "termine.lesen",
    "termine.mitglieder",
    "statistik.lesen",
    "vorstand.lesen",
]


@pytest.fixture
def club(orgs):
    org = orgs["a"]
    org.enabled_modules = ["members", "events", "api"]
    org.save()
    return org


@pytest.fixture
def chef(club):
    user = make_user("api-vorstand@example.org", first_name="Vera", last_name="Vorstand")
    give_role(user, club)
    return user


def in_days(days: int) -> str:
    return (timezone.localdate() + datetime.timedelta(days=days)).isoformat()


def create(api, user, org, **fields):
    body = {"name": "Verbandssoftware", "scopes": ALL, "expires_at": in_days(200), **fields}
    return api(user).post(f"/api/orgs/{org.pk}/api-accesses/", json.dumps(body), JSON)
