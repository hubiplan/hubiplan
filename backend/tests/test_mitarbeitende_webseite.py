"""Geschäftsstelle auf der Kontaktseite der Webseite (docs/mitarbeitende.md, Etappe 5)."""

from __future__ import annotations

import datetime

import pytest
from django.utils import timezone

from access import staff
from access.models import Employment
from core.tenancy import rls_bypass
from website import office
from website.models import Website
from website.privacy import facts
from website.public import SiteView

pytestmark = pytest.mark.django_db
JSON = "application/json"


@pytest.fixture
def club(orgs):
    club = orgs["a"]
    club.enabled_modules = [*club.enabled_modules, "staff", "website"]
    club.save()
    return club


@pytest.fixture
def site(club):
    with rls_bypass():
        website, _ = Website.objects.get_or_create(
            organization=club, defaults={"public_key": Website.new_key()}
        )
        website.state = "public"
        website.blocks = {"contact": True}
        website.office_on = True
        website.office_email = "geschaeftsstelle@example.org"
        website.office_hours = "Montag 9 bis 12 Uhr"
        website.save()
    return website


def _employment(club, **kwargs):
    values = {
        "organization": club,
        "first_name": "Petra",
        "last_name": "Beispiel",
        "activity": "Buchhaltung",
        "valid_from": timezone.localdate() - datetime.timedelta(days=30),
        **kwargs,
    }
    with rls_bypass():
        return Employment.objects.create(**values)


def _office(site):
    with rls_bypass():
        return SiteView(Website.objects.get(pk=site.pk)).office()


def test_namen_nur_mit_einwilligung_und_waehrend_der_beschaeftigung(club, site):
    today = timezone.localdate()
    _employment(club, last_name="Ohne")
    _employment(
        club,
        last_name="Zukunft",
        valid_from=today + datetime.timedelta(days=1),
        website_consent_on=today,
    )
    _employment(
        club,
        last_name="Ende",
        valid_until=today - datetime.timedelta(days=1),
        website_consent_on=today,
    )
    assert _office(site)["people"] == []
    with rls_bypass():
        assert "office_staff" not in facts(site)
    _employment(club, website_consent_on=today)
    assert _office(site) == {
        "name": "Geschäftsstelle",
        "email": "geschaeftsstelle@example.org",
        "phone": None,
        "hours": "Montag 9 bis 12 Uhr",
        "recipient": "geschaeftsstelle",
        "people": [{"name": "Petra Beispiel", "activity": "Buchhaltung"}],
    }
    with rls_bypass():
        assert facts(site)["office_staff"] is True
    # Ohne das Modul bleibt die Geschäftsstelle, Namen verschwinden
    club.enabled_modules = [m for m in club.enabled_modules if m != "staff"]
    club.save()
    assert _office(site)["people"] == []


def test_kontaktformular_schickt_an_die_funktionsadresse(site):
    with rls_bypass():
        view = SiteView(site)
        assert {"id": office.RECIPIENT, "name": "Geschäftsstelle"} in view.recipients()
        assert view.resolve_recipient(office.RECIPIENT) == (
            "Geschäftsstelle",
            ["geschaeftsstelle@example.org"],
        )
        site.office_on = False
        site.save()
        view = SiteView(site)
        assert view.office() is None
        assert office.RECIPIENT not in [r["id"] for r in view.recipients()]
        assert view.resolve_recipient(office.RECIPIENT) is None


def test_ohne_angaben_keine_geschaeftsstelle(site):
    with rls_bypass():
        site.office_email = site.office_hours = ""
        site.save()
    assert _office(site) is None


def test_einwilligung_eintragen_und_zurueckziehen(api, club, board_a):
    client = api(board_a)
    employment = _employment(club)
    url = f"/api/orgs/{club.pk}/staff/{employment.pk}/"
    r = client.patch(url, {"website_consent": True}, content_type=JSON)
    assert r.status_code == 200, r.content
    assert r.json()["website_consent"] is True
    assert r.json()["website_consent_on"] == timezone.localdate().isoformat()
    # Andere Änderungen lassen sie stehen
    r = client.patch(url, {"activity": "Leitung"}, content_type=JSON)
    assert r.json()["website_consent"] is True
    assert client.patch(url, {"website_consent": "ja"}, content_type=JSON).status_code == 400
    r = client.patch(url, {"website_consent": False}, content_type=JSON)
    assert r.json()["website_consent"] is False


def test_nach_einem_jahr_ist_die_einwilligung_weg(club):
    past = timezone.localdate() - datetime.timedelta(days=staff.KEEP_DAYS + 5)
    e = _employment(
        club,
        valid_from=past - datetime.timedelta(days=100),
        valid_until=past,
        website_consent_on=past,
    )
    assert staff.reduce_due() == 1
    with rls_bypass():
        e.refresh_from_db()
    assert e.website_consent_on is None
