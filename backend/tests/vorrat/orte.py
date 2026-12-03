"""Gemeinsame Testvoraussetzungen, vorher in test_orte.py."""

import pytest

from tests.factories import give_role, make_user


@pytest.fixture
def setup(orgs, api):
    club = orgs["a"]
    chef = make_user("terminwart@example.org")
    give_role(chef, club, permissions=["events.view", "events.edit"], name="Terminwart")
    reader = make_user("beisitz@example.org")
    give_role(reader, club, permissions=["events.view"], name="Beisitz")
    fed = make_user("bund@example.org")
    give_role(fed, orgs["federation"], permissions=["events.edit"], name="Bundesvorstand")
    other = make_user("andere@example.org")
    give_role(other, orgs["b"], permissions=["events.edit"], name="Terminwart")
    return {
        "club": club,
        "chef": api(chef),
        "reader": api(reader),
        "fed": api(fed),
        "other": api(other),
        "url": f"/api/orgs/{club.pk}/places/",
        "fed_url": f"/api/orgs/{orgs['federation'].pk}/places/",
        "other_url": f"/api/orgs/{orgs['b'].pk}/places/",
    }
