"""Gemeinsame Testvoraussetzungen, vorher in test_quittung.py."""

import uuid

import pytest

from tests.vorrat.m9_billing import JSON, c, club, setup  # noqa: F401

LINE = {"width": 600, "height": 200, "strokes": [[[10, 100], [200, 40], [400, 160], [590, 90]]]}


@pytest.fixture(autouse=True)
def _private(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"


@pytest.fixture
def q(club, setup, c):
    """Kasse mit einer Ausgabe-Kategorie; URL der Quittungen."""
    fin = f"/api/orgs/{club.pk}/finance"
    out = c.post(
        f"{fin}/categories/", {"name": "Auslagen", "kind": "expense"}, content_type=JSON
    ).json()["id"]
    return {"url": f"{fin}/cash-receipts/", "fin": fin, "out": out, **setup}


@pytest.fixture
def bestand(c, q):
    """500 € in der Barkasse (sonst fiele sie bei Auszahlungen unter null)."""
    resp = c.post(
        f"{q['fin']}/bookings/",
        {
            "date": "2025-01-02",
            "kind": "income",
            "amount": "500.00",
            "account": q["cash"],
            "category": q["cat"],
            "text": "Kassenbestand",
        },
        content_type=JSON,
    )
    assert resp.status_code == 201, resp.json()
    return resp.json()["id"]


def draft(c, q, **extra):
    data = {
        "direction": "out",
        "counterparty_name": "Max Muster",
        "amount": "120.50",
        "purpose": "Auslagen Kranzniederlegung",
        "account": q["cash"],
        "category": q["out"],
        **extra,
    }
    resp = c.post(q["url"], data, content_type=JSON)
    assert resp.status_code == 201, resp.json()
    return resp.json()


def sign(c, q, rid, role, data=None):
    return c.put(f"{q['url']}{rid}/signatures/{role}/", data or LINE, content_type=JSON)


def finalize(c, q, rid, key=None, **data):
    return c.post(
        f"{q['url']}{rid}/finalize/",
        {"confirmed": True, **data},
        content_type=JSON,
        HTTP_IDEMPOTENCY_KEY=key or str(uuid.uuid4()),
    )
