"""Gemeinsame Testvoraussetzungen, vorher in test_m3_workflows.py."""

import pytest

from tests.vorrat.m2_members import admit, make_types

JSON = "application/json"


@pytest.fixture
def types(orgs):
    return {key: make_types(orgs[key]) for key in ("a", "b", "c")}


@pytest.fixture
def member(api, orgs, types, board_a):
    return admit(api(board_a), orgs["a"], types["a"]["aktiv"]).json()


def url(orgs, member, suffix):
    return f"/api/orgs/{orgs['a'].pk}/members/{member['id']}/{suffix}"
