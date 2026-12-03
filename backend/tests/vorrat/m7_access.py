"""Gemeinsame Testvoraussetzungen, vorher in test_m7_access.py."""

import re

import pytest

from memberaccess.models import PortalAccess
from members.models import DepartmentRoleHolder
from organizations.models import Department, DepartmentRole
from tests.factories import make_member

JSON = "application/json"


def link_token(body: str) -> str:
    return re.search(r"/anmelden/link/([\w-]+)", body).group(1)


@pytest.fixture
def club(orgs):
    club = orgs["a"]
    club.member_portal_enabled = True
    club.department_access_enabled = True
    club.save()
    return club


@pytest.fixture
def zug(club):
    return Department.objects.create(
        self_managed=True, organization=club, name="Jägerzug", founding_year=1950
    )


@pytest.fixture
def kassierer(club, zug, api, board_a):
    """Mitglied des Zugs mit der Rolle Zugkassierer und eingerichtetem Zugang."""
    role = DepartmentRole.objects.create(
        organization=club,
        department=zug,
        name="Zugkassierer",
        permissions=["members.view", "members.edit", "logins.edit"],
    )
    m = make_member(club, "Karl", "Kasse", "karl@example.org", departments=[zug])
    DepartmentRoleHolder.objects.create(
        organization=club, membership=m, role=role, valid_from="2020-01-01"
    )
    api(board_a).post(f"/api/orgs/{club.pk}/members/{m.pk}/access/")
    user = PortalAccess.objects.get(membership=m).user
    user.set_password("Sicheres-Passwort-123")
    user.save()
    return user
