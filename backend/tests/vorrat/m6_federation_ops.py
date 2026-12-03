"""Gemeinsame Testvoraussetzungen, vorher in test_m6_federation_ops.py."""

import pytest

from tests.factories import give_role, make_user
from tests.vorrat.m2_members import admit, make_types


@pytest.fixture(autouse=True)
def _eager(settings, tmp_path):
    settings.CELERY_TASK_ALWAYS_EAGER = True
    settings.PRIVATE_ROOT = tmp_path / "private"


@pytest.fixture
def types(orgs):
    return {key: make_types(orgs[key]) for key in ("a", "b", "c")}


@pytest.fixture
def board_fed(orgs):
    user = make_user("verband@example.org")
    give_role(user, orgs["federation"])
    return user


@pytest.fixture
def members(api, orgs, types, board_a, board_b, board_c):
    a = admit(api(board_a), orgs["a"], types["a"]["aktiv"], last_name="Adler").json()
    admit(api(board_b), orgs["b"], types["b"]["passiv"], last_name="Berg", birth_date="1970-01-01")
    admit(api(board_c), orgs["c"], types["c"]["aktiv"], last_name="Christ", birth_date="1960-01-01")
    return a


def set_access(orgs, value):
    orgs["federation"].federation_member_access = value
    orgs["federation"].save()
