"""Gemeinsame Testvoraussetzungen, vorher in test_meldungen.py."""

import pytest

from tests.factories import make_member


def url(org, rest=""):
    return f"/api/orgs/{org.pk}/entries/{rest}"


@pytest.fixture
def club(orgs):
    org = orgs["a"]
    org.enabled_modules = ["members", "competitions", "entries", "calls"]
    org.short_name = "Hubertus"
    org.save()
    return org


@pytest.fixture
def schuetzen(club):
    names = [
        ("Max", "Muster"),
        ("Erika", "Beispiel"),
        ("Otto", "Normal"),
        ("Jürgen", "Müller"),
        ("Anna", "Schmidt"),
        ("Paul", "Weber"),
        ("Lena", "Kraus"),
        ("Karl", "Klein"),
        ("Ida", "Groß"),
        ("Tom", "Lang"),
        ("Uwe", "Kurz"),
    ]
    return {first: make_member(club, first, last) for first, last in names}


def _call(c, club, **extra):
    data = {
        "title": "Vergleichsschießen 2027",
        "organizer": "Testbund e. V.",
        "organizer_address": "Schützenweg 1\n12345 Musterstadt",
        "organizer_email": "meldung@testbund.example.org",
        "date": "2027-06-12",
        "deadline": "2027-05-31",
        "location": "Musterstadt",
        "template": "mannschaften",
        **extra,
    }
    resp = c.post(url(club, "calls/"), data, "application/json")
    assert resp.status_code == 201, resp.content
    return resp.json()


def _post(c, path, data):
    resp = c.post(path, data, "application/json")
    assert resp.status_code in (200, 201), resp.content
    return resp.json()
