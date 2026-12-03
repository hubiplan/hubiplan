"""Gemeinsame Testvoraussetzungen, vorher in test_briefvorlage.py."""

import pytest

from core.tenancy import tenant_context
from organizations.models import Department


@pytest.fixture
def club(orgs):
    club = orgs["a"]
    club.contact_email = "info@verein-a.example.org"
    club.contact_phone = "0123 456"
    club.short_name = "VA"
    club.save()
    return club


@pytest.fixture
def zug(club):
    with tenant_context(club.pk):
        return Department.objects.create(organization=club, name="Jägerzug", founding_year=1950)
