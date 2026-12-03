"""Gemeinsame Testvoraussetzungen, vorher in test_einvoice_workflow.py."""

import uuid

import pytest

from core.tenancy import tenant_context
from finance.models import Category
from tests.vorrat.m9_billing import JSON, base, c, club, setup, zug  # noqa: F401


@pytest.fixture(autouse=True)
def private(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"


def party(name):
    return {
        "name": name,
        "street": "Musterstraße 1",
        "postcode": "12345",
        "city": "Musterstadt",
        "country": "DE",
        "email": "rechnung@example.org",
        "vat_id": "DE123456789",
        "tax_number": "",
        "contact": "Alex Beispiel",
        "phone": "+49 30 123456",
    }


@pytest.fixture
def payload(c, base, club):
    buyer = party("Veranstalter Beispiel")
    response = c.post(
        f"{base}/partners/", {"name": buyer["name"], "details": buyer}, content_type=JSON
    )
    assert response.status_code == 201, response.content
    with tenant_context(club.pk):
        category = Category.objects.create(organization=club, name="Leistungen", kind="income")
    return {
        "partner": response.json()["id"],
        "payment_category": category.pk,
        "date": "2026-11-01",
        "due_date": "2026-11-15",
        "subject": "Vereinsleistung",
        "seller": party("Musikverein Beispiel"),
        "buyer": buyer,
        "buyer_reference": "AUFTRAG-1",
        "service_start": "2026-10-31",
        "service_end": "2026-10-31",
        "iban": "DE89370400440532013000",
        "lines": [
            {
                "text": "Musikalische Begleitung",
                "quantity": "3",
                "unit_price": "100.00",
                "tax_category": "S",
                "tax_rate": "19",
                "allowance": "10.00",
                "charge": "5.00",
                "adjustment_reason": "Vereinbarter Nachlass und Anfahrt",
            },
            {
                "text": "Zusatzleistung",
                "quantity": "1",
                "unit_price": "50.00",
                "tax_category": "S",
                "tax_rate": "7",
            },
        ],
    }


def draft(c, base, payload, key=None):
    response = c.post(
        f"{base}/electronic/",
        payload,
        content_type=JSON,
        HTTP_IDEMPOTENCY_KEY=key or str(uuid.uuid4()),
    )
    assert response.status_code in (200, 201), response.content
    return response.json()


def issued(c, base, payload):
    item = draft(c, base, payload)
    response = c.post(f"{base}/electronic/{item['id']}/finalize/", {}, content_type=JSON)
    assert response.status_code == 200, response.content
    return response.json()
