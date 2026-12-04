"""Eigene Designs und Hausstil (Konzept webseite-individueller W5, Ralf 04.12.2026).
Alle Daten erfunden."""

import pytest
from django.test import Client

from access.catalog import PLATFORM_EDIT
from organizations.models import Organization
from website import own_designs
from website.designs import DESIGNS
from website.models import OwnDesign

from .factories import give_role, make_user, make_website

WERTE = {
    "design": "festive",
    "color_roles": {"festive": {"header": 1}, "classic": {"header": 0}},
    "style": {"font": "festive", "corners": "round"},
    "layouts": {},
}


def test_werte_werden_geprueft():
    clean = own_designs.clean(WERTE, set(DESIGNS))
    assert clean["design"] == "festive" and list(clean["color_roles"]) in ([], ["festive"])
    assert clean["style"] == {"font": "festive", "corners": "round"}
    with pytest.raises(ValueError):
        own_designs.clean({**WERTE, "design": "gibtsnicht"}, set(DESIGNS))
    with pytest.raises(ValueError):
        own_designs.clean({**WERTE, "style": {"font": "comic"}}, set(DESIGNS))
    assert own_designs.clean_fixed(["font", "size", "unbekannt"], clean) == ["font"]


@pytest.mark.django_db(transaction=True)
def test_verband_gibt_design_an_vereine_weiter(orgs, api):
    verband, a, c = orgs["federation"], orgs["a"], orgs["c"]
    for org in (verband, a, c):
        org.enabled_modules = ["members", "website"]
        org.save()
        make_website(org, public_key=f"eigen-{org.pk}")
    chef = make_user("verband-design@example.org")
    give_role(chef, verband, permissions=["website.edit"], name="Webseite")
    resp = api(chef).post(
        f"/api/orgs/{verband.pk}/website/own-designs/",
        {"name": "Verbandsfarben", "hint": "Ruhig", "values": WERTE},
        "application/json",
    )
    assert resp.status_code == 201, resp.content
    pk = resp.json()["id"]
    assert resp.json()["house_style"] is False
    # Einen Hausstil legt nur die Plattformverwaltung an
    resp = api(chef).post(
        f"/api/orgs/{verband.pk}/website/own-designs/",
        {"name": "Hausstil", "values": WERTE, "house_style": True},
        "application/json",
    )
    assert resp.status_code == 403
    # Der Verein darunter sieht es, darf es aber nicht löschen
    verein = make_user("verein-design@example.org")
    give_role(verein, a, permissions=["website.edit"], name="Webseite")
    seen = api(verein).get(f"/api/orgs/{a.pk}/website/own-designs/").json()["designs"]
    assert [(d["name"], d["inherited"], d["can_delete"]) for d in seen] == [
        ("Verbandsfarben", True, False)
    ]
    assert api(verein).delete(f"/api/orgs/{a.pk}/website/own-designs/{pk}/").status_code == 403
    # Ein Verein außerhalb des Verbands sieht es nicht
    fremd = make_user("fremd-design@example.org")
    give_role(fremd, c, permissions=["website.edit"], name="Webseite")
    assert api(fremd).get(f"/api/orgs/{c.pk}/website/own-designs/").json()["designs"] == []
    assert api(fremd).delete(f"/api/orgs/{c.pk}/website/own-designs/{pk}/").status_code == 404
    assert api(chef).delete(f"/api/orgs/{verband.pk}/website/own-designs/{pk}/").status_code == 204


@pytest.mark.django_db(transaction=True)
def test_hausstil_legt_regler_fest(orgs, api):
    club = orgs["a"]
    club.enabled_modules = ["members", "website"]
    club.save()
    site = make_website(
        club,
        public_key="hausstil-a",
        state="public",
        privacy_mode="link",
        privacy_url="https://example.org/datenschutz",
        style={"font": "modern", "size": "large"},
    )
    admin = make_user("plattform-design@example.org")
    give_role(admin, Organization.platform(), permissions=[PLATFORM_EDIT], name="Plattform")
    give_role(admin, club, permissions=["website.edit"], name="Webseite")
    resp = api(admin).post(
        f"/api/orgs/{club.pk}/website/own-designs/",
        {
            "name": "Hausstil Verband",
            "values": WERTE,
            "house_style": True,
            "fixed": ["font", "size"],
        },
        "application/json",
    )
    assert resp.status_code == 201, resp.content
    hausstil = resp.json()
    # Festlegen geht nur, was der Hausstil selbst setzt
    assert hausstil["house_style"] is True and hausstil["fixed"] == ["font"]
    assert OwnDesign.objects.get(pk=hausstil["id"]).organization_id is None
    # Gewählt wie jedes Design über den Entwurf, dann veröffentlicht
    resp = api(admin).put(
        f"/api/orgs/{club.pk}/website/",
        {"draft": {"house_style": hausstil["id"], "style": {"font": "clear", "size": "large"}}},
        "application/json",
    )
    assert resp.status_code == 200, resp.content
    resp = api(admin).post(f"/api/orgs/{club.pk}/website/design/publish/", {}, "application/json")
    assert resp.status_code in (200, 204), resp.content
    site.refresh_from_db()
    assert site.house_style == hausstil["id"]
    info = Client().get("/api/public/site/v1/hausstil-a/").json()
    # Festgelegt gilt der Wert des Hausstils, der Rest bleibt eigene Wahl
    assert info["style"]["font"] == "festive" and info["style"]["size"] == "large"
    # Ein unbekannter Hausstil wird abgelehnt
    resp = api(admin).put(
        f"/api/orgs/{club.pk}/website/", {"draft": {"house_style": 999999}}, "application/json"
    )
    assert "house_style" not in resp.json().get("website", {}).get("draft", {})
    # Gelöscht wirkt er nicht mehr
    resp = api(admin).delete(f"/api/orgs/{club.pk}/website/own-designs/{hausstil['id']}/")
    assert resp.status_code == 204
    info = Client().get("/api/public/site/v1/hausstil-a/").json()
    assert info["style"]["font"] == "clear"
