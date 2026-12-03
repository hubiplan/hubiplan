"""Gemeinsame Testvoraussetzungen, vorher in test_az04_pauschalen_untereinheiten.py."""

from organizations.models import Department
from tests.vorrat.m9_billing import club  # noqa: F401


def _untereinheit(club):
    unit = Department.objects.create(
        organization=club, name="Spielmannszug", founding_year=1980, own_workspace=True
    )
    unit.enabled_modules = sorted({*(unit.enabled_modules or []), "finance", "tax"})
    unit.save()
    return unit
