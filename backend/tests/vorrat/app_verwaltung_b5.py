"""Gemeinsame Testvoraussetzungen, vorher in test_app_verwaltung_b5.py."""

import pytest

from billing.models import Invoice
from tests.vorrat.m9_billing import base, c, members, start_run  # noqa: F401


@pytest.fixture
def offen(c, base, members):
    """Festgeschriebener Beitragslauf: offene Rechnungen."""
    run = start_run(c, base).json()
    assert c.post(f"{base}/runs/{run['id']}/finalize/").status_code == 200
    return Invoice.objects.get(membership=members["erika"])
