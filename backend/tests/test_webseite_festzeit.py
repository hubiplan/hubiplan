"""Festzeit-Gestaltung (Konzept webseite-individueller W8, Ralf 04.12.2026): im Zeitraum eine
andere Gestaltung, danach von selbst wieder die normale. Alle Daten erfunden."""

import datetime

import pytest
from django.test import Client
from django.utils import timezone

from website import seasons
from website.models import WebsiteImage

from .factories import give_role, make_user, make_website

KEY = "festzeit-a"
DESIGNS = {"classic", "festive", "stage"}


def fest(**more):
    return {"name": "Schützenfest", "start": "2027-06-10", "end": "2027-06-14", **more}


def test_pruefung():
    [s] = seasons.validate([fest(design="festive", style={"font": "festive"})], DESIGNS)
    assert s["start"] == "2027-06-10" and s["design"] == "festive"
    assert s["style"] == {"font": "festive"} and s["id"] == "f1"
    for kaputt in (
        [fest(name="")],
        [fest(end="2027-06-01")],
        [fest(end="2027-09-01")],
        [fest(design="gibtsnicht")],
        [fest(style={"font": "comic"})],
        [fest(start="morgen")],
        [fest(id=str(i)) for i in range(6)],
    ):
        with pytest.raises(ValueError):
            seasons.validate(kaputt, DESIGNS)


def test_keine_ueberschneidung():
    with pytest.raises(ValueError, match="überschneiden"):
        seasons.validate(
            [fest(), fest(name="Kirmes", start="2027-06-14", end="2027-06-20")], DESIGNS
        )
    assert (
        len(
            seasons.validate(
                [fest(), fest(name="Kirmes", start="2027-06-15", end="2027-06-20")], DESIGNS
            )
        )
        == 2
    )


def test_nur_bekannte_bilder():
    [s] = seasons.validate([fest(header_image=[3, 4, "x", 99])], DESIGNS, {3, 4})
    assert s["header_image"] == [3, 4]


def test_gilt_nur_im_zeitraum():
    value = seasons.validate([fest(style={"font": "festive"})], DESIGNS)
    tag = datetime.date.fromisoformat
    assert seasons.active(value, tag("2027-06-09")) is None
    assert seasons.active(value, tag("2027-06-10"))["name"] == "Schützenfest"
    assert seasons.active(value, tag("2027-06-14")) is not None
    assert seasons.active(value, tag("2027-06-15")) is None


def test_vorschau_zeigt_festzeit_vorher():
    value = seasons.validate([fest(preview=True)], DESIGNS)
    tag = datetime.date(2027, 1, 1)
    assert seasons.active(value, tag, preview=False) is None
    assert seasons.active(value, tag, preview=True)["name"] == "Schützenfest"


@pytest.mark.django_db(transaction=True)
def test_oeffentlich_im_zeitraum(orgs, api):
    club = orgs["a"]
    club.enabled_modules = ["members", "events", "website"]
    club.save()
    site = make_website(
        club,
        public_key=KEY,
        state="public",
        privacy_mode="link",
        privacy_url="https://example.org/datenschutz",
        style={"size": "large"},
    )
    user = make_user("festzeit@example.org")
    give_role(user, club, permissions=["website.edit"], name="Webseite")
    manager = api(user)
    bild = WebsiteImage.objects.create(
        organization=club, website=site, key="festzelt", alt_text="Festzelt"
    )
    heute = timezone.localdate()
    value = [
        {
            "name": "Schützenfest",
            "start": (heute - datetime.timedelta(days=1)).isoformat(),
            "end": (heute + datetime.timedelta(days=2)).isoformat(),
            "design": "festive",
            "style": {"font": "festive", "line": "strong"},
            "header_image": [bild.pk],
            "notice": "Wir feiern Schützenfest!",
        }
    ]
    resp = manager.put(
        f"/api/orgs/{club.pk}/website/", {"draft": {"seasons": value}}, "application/json"
    )
    assert resp.status_code == 200, resp.content
    # Festzeiten gehören zum Entwurf: Besucher sehen sie erst nach dem Veröffentlichen
    info = Client().get(f"/api/public/site/v1/{KEY}/").json()
    assert info["design"] != "festive"
    assert resp.json()["website"]["draft"]["seasons"][0]["name"] == "Schützenfest"
    resp = manager.post(f"/api/orgs/{club.pk}/website/design/publish/", {}, "application/json")
    assert resp.status_code in (200, 204), resp.content
    info = Client().get(f"/api/public/site/v1/{KEY}/").json()
    assert info["design"] == "festive"
    # Die Regler der Festzeit liegen über den normalen
    assert info["style"]["font"] == "festive" and info["style"]["size"] == "large"
    assert info["notice"]["text"] == "Wir feiern Schützenfest!"
    assert "festzelt" in str(info["header_images"])  # Kopfbild der Festzeit
    site.refresh_from_db()
    assert site.design != "festive"  # gespeichert bleibt die normale Gestaltung
