"""Gemeinsame Testvoraussetzungen, vorher in test_webseite_menue_links.py."""

import pytest

from tests.factories import give_role, make_user, make_website
from website import menu
from website.models import Website
from website.public import SiteView

KEY = "links-a"


@pytest.fixture
def club(orgs):
    org = orgs["a"]
    org.enabled_modules = ["members", "events", "website"]
    org.save()
    return org


@pytest.fixture
def site(club):
    return make_website(club, public_key=KEY, state="maintenance")


@pytest.fixture
def client_web(club, api):
    user = make_user("web-links@example.org")
    give_role(user, club, permissions=["website.edit"], name="Webseite")
    return api(user)


def put(c, club, data):
    return c.put(f"/api/orgs/{club.pk}/website/", data, "application/json")


def nav(site):
    return menu.public_nav(SiteView(Website.objects.get(pk=site.pk)))
