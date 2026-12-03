"""Gemeinsame Testvoraussetzungen, vorher in test_audit_finanzen.py."""

import uuid

import pytest

from billing.models import Invoice
from tests.vorrat.m9_billing import base, c, members, setup, start_run  # noqa: F401

JSON = "application/json"


@pytest.fixture
def invoice(c, base, members):
    run = start_run(c, base).json()
    c.post(f"{base}/runs/{run['id']}/finalize/")
    return Invoice.objects.get(membership=members["erika"])


def pay(c, base, invoice, setup, key=None, **data):
    headers = {"HTTP_IDEMPOTENCY_KEY": key or str(uuid.uuid4())}
    return c.post(
        f"{base}/invoices/{invoice.pk}/payments/",
        {"date": "2025-02-10", "method": "transfer", "account": setup["bank"], **data},
        content_type=JSON,
        **headers,
    )
