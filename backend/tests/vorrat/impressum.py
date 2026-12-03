"""Gemeinsame Testvoraussetzungen, vorher in test_impressum.py."""

import pytest

from organizations.models import Organization
from tests.factories import give_role, make_user


@pytest.fixture
def platform_admin(db):
    user = make_user("plattform@example.org")
    give_role(user, Organization.platform())
    return user
