"""Aussehen eines Abschnitts aus der Galerie (Konzept webseite-individueller W1/W2, Ralf
04.12.2026): Karte, hervorgehoben, Bild dahinter, Ausrichtung, Abstand und Kante.
Alle Daten erfunden."""

import pytest
from django.test import Client

from website import home
from website.home import normalize, skeleton
from website.models import DEFAULT_HOME_OFF, HOME_SECTIONS, WebsiteImage

from .factories import give_role, make_user, make_website

KEY = "aussehen-a"


def _norm(items):
    return normalize(items, HOME_SECTIONS, DEFAULT_HOME_OFF)


def _one(item):
    return {s["key"]: s for s in _norm([item])}[item["key"]]


def test_bisherige_abschnitte_bleiben_unveraendert():
    """Ohne Angaben kommt kein neues Feld dazu: alte Stände sehen gleich aus."""
    s = _one({"key": "greeting", "on": True, "bg": "p0", "width": "full"})
    assert not set(home.LOOK_FIELDS) & set(s)


def test_nur_bekannte_stufen_und_keine_vorgaben():
    s = _one(
        {
            "key": "greeting",
            "on": True,
            "look": "card",
            "align": "center",
            "space": "generous",
        }
    )
    assert (s["look"], s["align"], s["space"]) == ("card", "center", "generous")
    s = _one({"key": "greeting", "on": True, "look": "flat", "align": "left", "space": "x"})
    assert not set(home.LOOK_FIELDS) & set(s)
    assert "look" not in _one({"key": "greeting", "on": True, "look": "<b>"})


def test_bild_dahinter_nicht_bei_bildabschnitten():
    """Banner, Bilder, Alben und Titelbild sind selbst Bilder: dort kein Bild dahinter."""
    assert "look" not in _one({"key": "carousel", "on": True, "look": "photo", "photo": 3})
    custom = _norm([{"key": "c:banner", "kind": "banner", "on": True, "look": "photo", "photo": 3}])
    assert "look" not in custom[0]
    s = _one({"key": "greeting", "on": True, "look": "photo", "photo": 3, "focus": "top"})
    assert (s["look"], s["photo"], s["focus"]) == ("photo", 3, "top")


def test_bild_nur_mit_aussehen_bild():
    s = _one({"key": "greeting", "on": True, "look": "card", "photo": 3, "focus": "top"})
    assert "photo" not in s and "focus" not in s


def test_kante_nur_an_farbe_verlauf_oder_bild():
    assert "edge" not in _one({"key": "greeting", "on": True, "edge": "wave"})
    assert "edge" not in _one({"key": "greeting", "on": True, "bg": "light", "edge": "wave"})
    assert _one({"key": "greeting", "on": True, "bg": "p1", "edge": "wave"})["edge"] == "wave"
    assert _one({"key": "greeting", "on": True, "bg": "g0", "edge": "slant"})["edge"] == "slant"
    assert (
        _one({"key": "greeting", "on": True, "look": "photo", "photo": 2, "edge": "slant"})["edge"]
        == "slant"
    )
    # Karten haben keine schräge Kante
    assert "edge" not in _one(
        {"key": "greeting", "on": True, "bg": "p1", "look": "card", "edge": "wave"}
    )


def test_aussehen_gehoert_zum_geruest():
    """Wer nur Inhalte bearbeiten darf (F7), darf das Aussehen nicht ändern."""
    plain = [{"key": "greeting", "on": True}]
    for field, value in (("look", "card"), ("align", "center"), ("space", "compact")):
        assert skeleton(plain) != skeleton([{**plain[0], field: value}])


def test_bildnummer_wird_beim_kopieren_umgestellt():
    moved = home.remap(
        [{"key": "greeting", "on": True, "look": "photo", "photo": 5}],
        lambda table, old: old + 100 if table == "website.websiteimage" else None,
    )
    assert moved[0]["photo"] == 105


def test_bilder_dahinter_duerfen_ausgeliefert_werden():
    sections = _norm(
        [
            {"key": "greeting", "on": True, "look": "photo", "photo": 7},
            {"key": "events", "on": False, "look": "photo", "photo": 8},
        ]
    )
    ids = home.image_ids(sections)
    assert 7 in ids and 8 not in ids


@pytest.mark.django_db(transaction=True)
def test_speichern_und_oeffentlich(orgs, api):
    club = orgs["a"]
    club.enabled_modules = ["members", "events", "website"]
    club.save()
    site = make_website(
        club,
        public_key=KEY,
        state="public",
        privacy_mode="link",
        privacy_url="https://example.org/datenschutz",
    )
    user = make_user("aussehen@example.org")
    give_role(user, club, permissions=["website.edit"], name="Webseite")
    manager = api(user)
    foto = WebsiteImage.objects.create(
        organization=club, website=site, key="vereinsheim", alt_text="Vereinsheim"
    )
    resp = manager.put(
        f"/api/orgs/{club.pk}/website/",
        {
            "home_sections": [
                {
                    "key": "c:fest",
                    "kind": "text",
                    "on": True,
                    "look": "photo",
                    "photo": foto.pk,
                    "focus": "bottom",
                    "align": "center",
                    "edge": "wave",
                    "data": {"title": "Schützenfest", "text": "Ein erfundenes Fest."},
                },
                {"key": "greeting", "on": True, "look": "photo", "photo": 987654},
                {"key": "events", "on": True, "look": "highlight"},
            ]
        },
        "application/json",
    )
    assert resp.status_code == 200, resp.content
    saved = {s["key"]: s for s in resp.json()["website"]["home_sections"]}
    assert saved["c:fest"]["photo"] == foto.pk
    # Unbekannte Bilder fallen weg, das Aussehen bleibt (die Webseite zeigt dann eine Fläche)
    assert saved["greeting"]["look"] == "photo" and "photo" not in saved["greeting"]
    assert saved["events"]["look"] == "highlight"
    layout = {
        s["key"]: s for s in Client().get(f"/api/public/site/v1/{KEY}/").json()["home_layout"]
    }
    fest = layout["c:fest"]
    assert (fest["look"], fest["focus"], fest["align"], fest["edge"]) == (
        "photo",
        "bottom",
        "center",
        "wave",
    )
    assert isinstance(fest["photo"], dict) and fest["photo"].get("url")
    assert layout["events"]["look"] == "highlight"
