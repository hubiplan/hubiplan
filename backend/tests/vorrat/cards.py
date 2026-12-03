"""Gemeinsame Testvoraussetzungen, vorher in test_cards.py."""

import pytest
from django.test import Client

from cards.models import MemberCard
from core.tenancy import tenant_context
from organizations.models import Department
from tests.factories import make_member

JSON = "application/json"


@pytest.fixture(autouse=True)
def _private(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"
    settings.FRONTEND_URL = "https://verein.example"


@pytest.fixture
def club(orgs):
    club = orgs["a"]
    club.member_portal_enabled = True
    club.department_access_enabled = True
    club.enabled_modules = sorted({*club.enabled_modules, "cards"})
    club.save()
    return club


@pytest.fixture
def zug(club):
    return Department.objects.create(
        self_managed=True, organization=club, name="Jägerzug", founding_year=1950
    )


@pytest.fixture
def erika(club, zug):
    return make_member(club, "Erika", "Muster", "erika@example.org", departments=[zug])


def card_url(club, m):
    return f"/api/orgs/{club.pk}/members/{m.pk}/card/"


def token_of(m) -> str:
    with tenant_context(m.organization_id):
        return MemberCard.objects.get(membership=m).token


def scan(token):
    return Client().get(f"/api/public/card/{token}/")
