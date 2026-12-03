"""Gemeinsame Testvoraussetzungen, vorher in test_geschaeftspartner_sponsoring.py."""

import pytest

from tests.vorrat.geschaeftspartner import club  # noqa: F401


@pytest.fixture
def with_todos(club):
    modules = list(club.enabled_modules or [])
    if "todos" not in modules:
        club.enabled_modules = [*modules, "todos"]
        club.save(update_fields=["enabled_modules"])
    return club
