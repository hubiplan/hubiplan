"""Gemeinsame Testvoraussetzungen, vorher in test_mcp_briefbogen.py."""

from __future__ import annotations

import pytest

from tests.factories import give_role, make_user
from tests.vorrat.mcp_verein import club  # noqa: F401

LETTERHEAD = "verein.briefbogen"


ALL = f"webseite.lesen webseite.entwurf {LETTERHEAD}"


@pytest.fixture
def secretary(club):  # noqa: F811
    user = make_user("ki-brief@example.org", first_name="Max", last_name="Muster")
    give_role(
        user,
        club,
        permissions=["settings.edit", "settings.view", "webcontent.edit", "mcp.connect"],
        name="Schriftführung",
    )
    return user
