"""Gemeinsame Testvoraussetzungen, vorher in test_qualifikationen.py."""

import pytest

JSON = "application/json"


def ok(resp, code=(200, 201)):
    assert resp.status_code in ((code,) if isinstance(code, int) else code), resp.content
    return resp.json() if resp.content else None


@pytest.fixture
def setup(orgs, board_a, api):
    org = orgs["a"]
    org.enabled_modules = sorted({*org.enabled_modules, "qualifications", "helpers", "events"})
    org.save()
    return {
        "org": org,
        "c": api(board_a),
        "types": f"/api/orgs/{org.pk}/qualification-types/",
        "overview": f"/api/orgs/{org.pk}/qualifications/",
    }


def records(s, membership):
    return f"/api/orgs/{s['org'].pk}/members/{membership.pk}/qualifications/"


def new_type(s, name, **extra):
    return ok(s["c"].post(s["types"], {"name": name, **extra}, content_type=JSON))
