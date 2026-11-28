# ruff: noqa: F811  (Fixtures als Parameter)
"""Gleichzeitiges Bearbeiten (core/versioning.py): Einrichtung der Anmeldung an einem Termin.
Wer mit einer veralteten Fassung speichert, bekommt 409. Erfundene Daten."""

import pytest

from .test_anmeldungen import JSON, einrichten, fest, prices, soon  # noqa: F401  (Fixture)
from .test_m9_billing import _private, base, c, club, setup, zug  # noqa: F401  (Fixtures)

pytestmark = pytest.mark.django_db


def test_einrichtung_der_anmeldung_veraltete_fassung(c, fest):
    erste = einrichten(c, fest)
    alt = erste["setup_version"]
    daten = {"closes_at": soon(30), "prices": prices()}

    resp = c.put(fest["url"], {**daten, "capacity": 8, "version": alt}, content_type=JSON)
    assert resp.status_code == 200, resp.content
    assert resp.json()["setup_version"] > alt

    resp = c.put(fest["url"], {**daten, "capacity": 3, "version": alt}, content_type=JSON)
    assert resp.status_code == 409, resp.content
    assert "Die Anmeldung wurde inzwischen geändert. Bitte neu laden." in resp.json()["detail"]
    assert c.get(fest["url"]).json()["offer"]["capacity"] == 8

    # Ohne Fassung (ältere Oberfläche) wie bisher
    assert c.put(fest["url"], {**daten, "capacity": 6}, content_type=JSON).status_code == 200
