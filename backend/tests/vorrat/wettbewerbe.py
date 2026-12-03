"""Gemeinsame Testvoraussetzungen, vorher in test_wettbewerbe.py."""

import pytest

from organizations.models import Department
from tests.factories import make_member


def url(org, rest=""):
    return f"/api/orgs/{org.pk}/competitions/{rest}"


@pytest.fixture
def club(orgs):
    org = orgs["a"]
    org.enabled_modules = ["members", "competitions", "shooting"]
    org.save()
    return org


@pytest.fixture
def zuege(club):
    return {
        n: Department.objects.create(organization=club, parent=club, name=f"Zug {n}")
        for n in (1, 2, 3)
    }


@pytest.fixture
def schuetzen(club, zuege):
    out = {}
    names = [
        ("Max", "Muster", 1),
        ("Erika", "Beispiel", 1),
        ("Otto", "Normal", 1),
        ("Jürgen", "Müller", 2),
        ("Anna", "Schmidt", 2),
        ("Paul", "Weber", 2),
        ("Lena", "Kraus", 3),
    ]
    for first, last, zug in names:
        out[first] = make_member(club, first, last, departments=[zuege[zug]])
    return out


def _starter(c, org, comp_id, **data):
    resp = c.post(url(org, f"{comp_id}/starters/"), data, "application/json")
    assert resp.status_code == 201, resp.content
    return resp.json()


def _punkte(c, club, comp_id, scoring, starter, value):
    resp = c.put(
        url(club, f"{comp_id}/scores/"),
        {"scoring": scoring, "starter": starter, "value": value},
        "application/json",
    )
    return resp
