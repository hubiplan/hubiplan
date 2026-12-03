"""Gemeinsame Testvoraussetzungen, vorher in test_termine_weitergabe.py."""

import pytest

from tests.factories import give_role, make_user


@pytest.fixture
def cal(orgs):
    for org in orgs.values():
        org.enabled_modules = ["members", "events"]
        org.member_portal_enabled = True
        org.department_access_enabled = True
        org.save()
    return orgs


@pytest.fixture
def board_fed(cal):
    user = make_user("vorstand-bund@example.org")
    give_role(user, cal["federation"])
    return user
