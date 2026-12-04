"""Abschnitts- und Seitenvorlagen, Startvorlagen je Vereinsart (Konzept webseite-individueller
W9, Ralf 04.12.2026). Alle Daten erfunden."""

import pytest

from website import home, section_templates
from website.models import DEFAULT_HOME_OFF, HOME_SECTIONS, SectionTemplate, WebsiteImage

from .factories import give_role, make_user, make_website


def test_startvorlagen_sind_gueltig():
    """Jede Startvorlage besteht die Prüfung wie eine Änderung von Hand (ohne Verweise)."""
    starters = section_templates.starters()
    assert [s["key"] for s in starters] == ["shooting", "music", "sport", "general"]
    for starter in starters:
        sections = home.normalize(starter["sections"], HOME_SECTIONS, DEFAULT_HOME_OFF)
        assert {s["key"] for s in sections} >= set(HOME_SECTIONS)
        assert any(s.get("kind") == "join" for s in sections), starter["key"]


def test_startvorlagen_auf_englisch():
    from django.utils import translation

    with translation.override("en"):
        texts = str(section_templates.starters())
    assert "Mitglied werden" not in texts


def test_vorschlag_nach_modulen():
    class Org:
        enabled_modules = ["members", "music"]

    assert section_templates.suggested(Org) == "music"
    Org.enabled_modules = ["shooting", "competitions"]
    assert section_templates.suggested(Org) == "shooting"
    Org.enabled_modules = ["training"]
    assert section_templates.suggested(Org) == "sport"
    Org.enabled_modules = []
    assert section_templates.suggested(Org) == "general"


@pytest.mark.django_db(transaction=True)
def test_eigene_vorlage_anlegen_und_loeschen(orgs, api):
    club = orgs["a"]
    club.enabled_modules = ["members", "events", "website"]
    club.save()
    site = make_website(club, public_key="vorlagen-a")
    user = make_user("vorlagen@example.org")
    give_role(user, club, permissions=["website.edit"], name="Webseite")
    manager = api(user)
    bild = WebsiteImage.objects.create(
        organization=club, website=site, key="vereinsheim", alt_text="Vereinsheim"
    )
    url = f"/api/orgs/{club.pk}/website/templates/"
    resp = manager.get(url)
    assert resp.status_code == 200, resp.content
    assert resp.json()["templates"] == [] and len(resp.json()["starters"]) == 4
    assert resp.json()["can_share"] is False
    section = {
        "key": "c:fest",
        "kind": "text_image",
        "on": True,
        "look": "card",
        "data": {"title": "Schützenfest", "text": "Ein erfundenes Fest.", "image": bild.pk},
    }
    resp = manager.post(
        url,
        {"name": "Festankündigung", "kind": "section", "sections": [section]},
        "application/json",
    )
    assert resp.status_code == 201, resp.content
    saved = resp.json()
    # Verweise der Einheit bleiben Verweise
    assert saved["sections"][0]["data"]["image"] == bild.pk
    assert saved["sections"][0]["look"] == "card" and saved["for_all"] is False
    # Für alle nur Plattformverwalter
    resp = manager.post(
        url,
        {"name": "Für alle", "kind": "section", "sections": [section], "for_all": True},
        "application/json",
    )
    assert resp.status_code == 403
    # Kaputtes wird abgelehnt
    for kaputt in (
        {"name": "", "kind": "section", "sections": [section]},
        {"name": "x", "kind": "gibtsnicht", "sections": [section]},
        {"name": "x", "kind": "section", "sections": [section, section]},
        {"name": "x", "kind": "section", "sections": []},
    ):
        assert manager.post(url, kaputt, "application/json").status_code == 400, kaputt
    resp = manager.get(url)
    assert [t["name"] for t in resp.json()["templates"]] == ["Festankündigung"]
    # Für alle: Verweise fallen weg, das Aussehen bleibt
    shared = section_templates.clean(
        "section", [{**section, "look": "photo", "photo": bild.pk}], site, for_all=True
    )
    assert shared[0]["data"]["image"] is None
    assert shared[0]["look"] == "photo" and "photo" not in shared[0]
    assert manager.delete(f"{url}{saved['id']}/").status_code == 204
    assert not SectionTemplate.objects.filter(pk=saved["id"]).exists()


@pytest.mark.django_db(transaction=True)
def test_andere_einheit_sieht_vorlage_nicht(orgs, api):
    a, b = orgs["a"], orgs["b"]
    for club in (a, b):
        club.enabled_modules = ["members", "website"]
        club.save()
        make_website(club, public_key=f"vorlagen-{club.pk}")
    user = make_user("vorlagen-a@example.org")
    give_role(user, a, permissions=["website.edit"], name="Webseite")
    other = make_user("vorlagen-b@example.org")
    give_role(other, b, permissions=["website.edit"], name="Webseite")
    resp = api(user).post(
        f"/api/orgs/{a.pk}/website/templates/",
        {
            "name": "Startseite A",
            "kind": "home",
            "sections": [{"key": "greeting", "on": True, "look": "highlight"}],
        },
        "application/json",
    )
    assert resp.status_code == 201, resp.content
    pk = resp.json()["id"]
    seen = api(other).get(f"/api/orgs/{b.pk}/website/templates/").json()["templates"]
    assert seen == []
    assert api(other).delete(f"/api/orgs/{b.pk}/website/templates/{pk}/").status_code == 404
