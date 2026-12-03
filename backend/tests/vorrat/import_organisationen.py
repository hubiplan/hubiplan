"""Gemeinsame Testvoraussetzungen, vorher in test_import_organisationen.py."""

import pytest

from tests.vorrat.m2_members import make_types
from tests.vorrat.m5_exchange import upload

JSON = "application/json"


HEADER = [
    "Typ",
    "Name",
    "Namenszusatz",
    "Rechtsform",
    "Vorname",
    "Geburtsdatum",
    "Straße",
    "PLZ",
    "Ort",
    "Art",
    "Eintritt",
    "Mitgliedsnummer",
    "Ansprechpartner Name",
    "Ansprechpartner Vorname",
    "Ansprechpartner Funktion",
    "Ansprechpartner E-Mail",
]


ADDRESS = ["Musterstraße 1", "12345", "Musterstadt", "Akt.", "01.03.2015"]


@pytest.fixture
def types(orgs):
    return make_types(orgs["a"])


def run_import(c, org, types, data):
    job = upload(c, org, data).json()
    resp = c.patch(
        f"/api/orgs/{org.pk}/imports/{job['id']}/",
        {
            "mapping": job["mapping"],
            "value_mapping": {"member_type": {"Akt.": str(types["aktiv"].pk)}},
        },
        content_type=JSON,
    )
    assert resp.status_code == 200, resp.json()
    checked = c.post(f"/api/orgs/{org.pk}/imports/{job['id']}/validate/").json()
    return job, checked
