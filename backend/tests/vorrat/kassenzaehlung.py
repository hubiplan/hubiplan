"""Gemeinsame Testvoraussetzungen, vorher in test_kassenzaehlung.py."""

import pytest

from tests.vorrat.m9_billing import JSON, c, club, setup  # noqa: F401


@pytest.fixture
def fin(club):
    return f"/api/orgs/{club.pk}/finance"


@pytest.fixture
def kasse(c, fin, setup):
    """Barkasse mit 100 € Bestand, Kategorien für Differenz und Fest."""
    assert c.patch(f"{fin}/settings/", {"cash_counts_enabled": True}, content_type=JSON).json()[
        "cash_counts_enabled"
    ]
    cat = {}
    for name, kind in [
        ("Kassendifferenz", "both"),
        ("Getränkeverkauf", "income"),
        ("Eintritt", "income"),
    ]:
        resp = c.post(f"{fin}/categories/", {"name": name, "kind": kind}, content_type=JSON)
        cat[name] = resp.json()["id"]
    resp = c.post(
        f"{fin}/bookings/",
        {
            "date": "2025-06-01",
            "kind": "income",
            "amount": "100",
            "account": setup["cash"],
            "category": setup["cat"],
            "text": "Bareinzahlung",
        },
        content_type=JSON,
    )
    assert resp.status_code == 201, resp.json()
    return {"cash": setup["cash"], "bank": setup["bank"], **cat}


def zaehlung(c, fin, kasse, **extra):
    data = {
        "kind": "count",
        "account": kasse["cash"],
        "date": "2025-06-30",
        "denominations": {"5000": 1, "2000": 2, "100": 5},  # 95 €
        "counted_by": "Karla Kasse",
        "witness": "Paul Prüfer",
        **extra,
    }
    return c.post(f"{fin}/cash-counts/", data, content_type=JSON)
