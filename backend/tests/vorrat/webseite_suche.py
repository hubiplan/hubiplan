"""Gemeinsame Testvoraussetzungen, vorher in test_webseite_suche.py."""

import datetime

import pytest
from django.test import Client

from tests.factories import make_website

KEY = "suche-a"


WHEN = datetime.datetime(2026, 1, 1, tzinfo=datetime.UTC)


TILES = {
    "key": "c:k1",
    "kind": "tiles",
    "on": True,
    "data": {
        "title": "Wo du mitmachen kannst",
        "tiles": [
            {"title": "Bei den Fahnenschwenkern", "text": "Du schwenkst die Fahnen des Vereins."},
            {"title": "Im Spielmannszug", "text": "Trommeln und Flöten."},
        ],
    },
}


FAQ_OFF = {
    "key": "c:f1",
    "kind": "faq",
    "on": False,
    "data": {"title": "Fragen", "items": [{"question": "Ausgeschaltet?", "answer": "Geheimwort"}]},
}


@pytest.fixture
def club(orgs):
    org = orgs["a"]
    org.enabled_modules = ["members", "events", "website"]
    org.save()
    return org


@pytest.fixture
def site(club):
    site = make_website(club, public_key=KEY, state="public")
    site.blocks = {**(site.blocks or {}), "search": True, "units": True}
    site.home_sections = [{"key": "greeting", "on": True}, TILES, FAQ_OFF]
    site.save()
    return site


def hits(q):
    resp = Client().get(f"/api/public/site/v1/{KEY}/search/", {"q": q})
    assert resp.status_code == 200
    return resp.json()["results"]
