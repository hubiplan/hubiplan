"""Gemeinsame Testvoraussetzungen, vorher in test_anmeldungen_oeffentlich.py."""

import pytest
from django.test import Client

from core import formschutz
from tests.vorrat.anmeldungen import JSON, einrichten, fest, ok  # noqa: F401
from tests.vorrat.m9_billing import c  # noqa: F401


@pytest.fixture(autouse=True)
def leichte_aufgabe(monkeypatch):
    monkeypatch.setattr(formschutz, "MIN_SECONDS", 0)
    monkeypatch.setattr(formschutz, "DIFFICULTY", 4)


def _public(c, fest):
    """Termin öffentlich machen und die öffentliche Anmeldung einschalten."""
    ok(
        c.patch(
            f"{fest['org']}/events/{fest['event']['id']}/",
            {"visibility": "public"},
            content_type=JSON,
        )
    )
    return einrichten(c, fest, public=True)


def _send(key: str, **extra):
    form = ok(Client().get(f"/api/public/registration/{key}/"))
    ch = form["challenge"]
    guest = next(p for p in form["offer"]["prices"] if p["name"] == "Gäste")
    body = {
        "name": "Erika Beispiel",
        "email": "erika@example.org",
        "phone": "0123 456789",
        "persons": [
            {"name": "Erika Beispiel", "price_id": guest["id"]},
            {"name": "Max Beispiel", "price_id": guest["id"]},
        ],
        "privacy_accepted": True,
        "challenge": ch["token"],
        "nonce": formschutz.solve(ch["salt"], ch["difficulty"]),
        **extra,
    }
    return Client().post(f"/api/public/registration/{key}/", body, JSON)
