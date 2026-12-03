"""Gemeinsame Testvoraussetzungen, vorher in test_schiessscheiben.py."""

import pytest


@pytest.fixture
def verein(orgs):
    org = orgs["a"]
    org.enabled_modules = ["members", "competitions", "shooting"]
    org.save()
    return org
