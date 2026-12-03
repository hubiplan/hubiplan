"""Gemeinsame Testvoraussetzungen, vorher in test_belegung_mitglied.py."""

import pytest

from tests.factories import give_role, make_member, make_user
from tests.vorrat.buchungen import setup  # noqa: F401


@pytest.fixture
def mitglied(setup, api):  # noqa: F811
    s = setup
    org = s["org"]
    admin = make_user("vorstand@example.org")
    give_role(
        admin,
        org,
        permissions=["infrastructure.edit", "material.edit", "members.view"],
        name="Schriftführung",
    )
    s["vorstand"] = api(admin)
    s["membership"] = make_member(org, "Erika", "Beispiel", email="erika@example.org")
    return s
