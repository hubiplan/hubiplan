"""Vereinssuche der Instanz: nur eingetragene Einheiten, offen lesbar, Suche nach Wort und Ort,
Webseite nur wenn veröffentlicht, Online-Antrag nur wenn eingeschaltet. Erfundene Vereine."""

import pytest
from django.test import Client

from core.tenancy import rls_bypass
from tests.vorrat.webseite_verwaltung import site, url  # noqa: F401 – Fixture
from website.models import Website

from .factories import make_org, make_website

pytestmark = pytest.mark.django_db

PUBLIC = "/api/public/vereine/"


def liste(**params):
    resp = Client().get(PUBLIC, params)
    assert resp.status_code == 200, resp.content
    assert resp["Access-Control-Allow-Origin"] == "*"
    return resp.json()["clubs"]


def test_nur_eingetragene_und_suche(site, orgs, board_a, api):
    org = orgs["a"]
    org.postal_code, org.city = "12345", "Musterstadt"
    org.save(update_fields=["postal_code", "city"])
    other = make_org("Bogenclub Beispieldorf", postal_code="54321", city="Beispieldorf")
    make_website(other, public_key="k-bogen", directory_listed=True, directory_offers="Bogen")
    hidden = make_org("Versteckter Verein")
    make_website(hidden, public_key="k-weg")
    assert [c["name"] for c in liste()] == ["Bogenclub Beispieldorf"]

    resp = api(board_a).put(
        url(org),
        {
            "directory_listed": True,
            "directory_text": "Schießsport ab zwölf Jahren",
            "directory_offers": "Luftgewehr, Jugend , luftgewehr,",
        },
        content_type="application/json",
    )
    assert resp.status_code == 200, resp.content
    assert resp.json()["website"]["directory_listed"] is True
    names = [c["name"] for c in liste()]
    assert names == sorted([org.name, "Bogenclub Beispieldorf"])
    mine = next(c for c in liste() if c["name"] == org.name)
    assert mine["offers"] == ["Luftgewehr", "Jugend"]
    assert mine["city"] == "Musterstadt" and mine["text"] == "Schießsport ab zwölf Jahren"
    # Webseite nicht veröffentlicht, kein Antrag: beides leer
    assert mine["website"] == "" and mine["join_url"] == ""
    assert set(mine) == {
        "id",
        "name",
        "type",
        "postal_code",
        "city",
        "text",
        "offers",
        "website",
        "join_url",
    }
    assert [c["name"] for c in liste(q="jugend")] == [org.name]
    assert [c["name"] for c in liste(q="bogen")] == ["Bogenclub Beispieldorf"]
    assert [c["name"] for c in liste(ort="543")] == ["Bogenclub Beispieldorf"]
    assert [c["name"] for c in liste(ort="musterstadt")] == [org.name]
    assert liste(q="gibtesnicht") == []


def test_webseite_nur_wenn_oeffentlich_und_inaktive_fehlen(settings):
    settings.WEBSITE_PUBLIC_URL = ""
    org = make_org("Turnverein Musterhausen", website="https://tv-musterhausen.example/")
    site = make_website(org, public_key="k-tv", directory_listed=True)
    assert liste()[0]["website"] == "https://tv-musterhausen.example/"
    with rls_bypass():
        site.domains.create(organization=org, hostname="www.tv.example", is_primary=True)
        Website.objects.filter(pk=site.pk).update(state=Website.State.PUBLIC)
    assert liste()[0]["website"] == "https://www.tv.example/"
    org.is_active = False
    org.save(update_fields=["is_active"])
    assert liste() == []


def test_plattform_schaltet_vereinssuche_ab(orgs):
    """Sicherheitsprüfung 15.12.2026, N-4: Ohne den Schalter der Plattform nennt die
    Vereinssuche keine Einheit, auch nicht über die Suche."""
    from organizations.models import PlatformSettings

    other = make_org("Bogenclub Beispieldorf", city="Beispieldorf")
    make_website(other, public_key="k-bogen-aus", directory_listed=True)
    resp = Client().get(PUBLIC)
    assert resp.json()["enabled"] is True and len(resp.json()["clubs"]) == 1
    settings = PlatformSettings.load()
    settings.directory_enabled = False
    settings.save()
    for params in ({}, {"q": "Bogenclub"}, {"ort": "Beispieldorf"}):
        resp = Client().get(PUBLIC, params)
        assert resp.status_code == 200, resp.content
        assert resp.json() == {"clubs": [], "enabled": False}


def test_grenzen_der_offenen_suche(orgs):
    """Sicherheitsprüfung 15.12.2026, N-4: höchstens fünf Suchwörter, Grenze je Adresse."""
    from website import directory, directory_views

    other = make_org("Bogenclub Beispieldorf", city="Beispieldorf")
    make_website(other, public_key="k-bogen-grenze", directory_listed=True)
    # das sechste Wort zählt nicht mehr
    assert len(liste(q="Bogenclub Beispieldorf Bogenclub Bogenclub Bogenclub gibtesnicht")) == 1
    assert liste(q="gibtesnicht") == []
    assert directory.MAX_WORDS == 5
    codes = {Client().get(PUBLIC).status_code for _n in range(directory_views.RATE[0] + 2)}
    assert codes == {200, 429}
