"""Gemeinsame Testvoraussetzungen, vorher in test_m5_exchange.py."""

import datetime
import io

import pytest
from openpyxl import Workbook

from customfields.models import FieldDefinition
from tests.vorrat.m2_members import make_types

JSON = "application/json"


@pytest.fixture(autouse=True)
def _eager(settings, tmp_path):
    settings.CELERY_TASK_ALWAYS_EAGER = True
    settings.PRIVATE_ROOT = tmp_path / "private"


@pytest.fixture
def types(orgs):
    return {key: make_types(orgs[key]) for key in ("a", "b", "c")}


def xlsx(rows) -> io.BytesIO:
    wb = Workbook()
    ws = wb.active
    for r in rows:
        ws.append(r)
    buf = io.BytesIO()
    wb.save(buf)
    buf.seek(0)
    buf.name = "mitglieder.xlsx"
    return buf


HEADER = [
    "Nachname",
    "Vorname",
    "Geburtsdatum",
    "E-Mail",
    "Straße",
    "PLZ",
    "Ort",
    "Art",
    "Eintritt",
    "Austritt",
    "Eintritt 2",
    "Austritt 2",
    "Art 2",
    "Auszeichnung",
    "Datum",
]


def base_rows():
    return [
        HEADER,
        [
            "Muster",
            "Erika",
            "17.05.1980",
            "erika@example.org",
            "Weg 1",
            "12345",
            "Stadt",
            "Akt.",
            "01.03.2015",
            None,
            "01.01.2001",
            "31.12.2005",
            "Pass.",
            "Nadel",
            "2010-05-01",
        ],
        # zweite Zeile derselben Person: weitere Auszeichnung
        [
            "Muster",
            "Erika",
            "17.05.1980",
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            "Pokal",
            "2018-07-14",
        ],
        ["Fehler", "Fritz", "kein Datum", "f@example.org", "Weg", "1", "x", "Akt.", "2020"],
        [
            "Alt",
            "Anton",
            datetime.date(1950, 1, 1),
            None,
            None,
            None,
            None,
            "Pass.",
            "1970",
            "1999",
        ],
    ]


def upload(client, org, rows):
    return client.post(f"/api/orgs/{org.pk}/imports/", {"file": xlsx(rows)})


@pytest.fixture
def awards(orgs):
    return FieldDefinition.objects.create(
        organization=orgs["a"],
        label="Auszeichnung",
        key="auszeichnung",
        repeatable=True,
        subfields=[
            {"key": "bezeichnung", "label": "Bezeichnung", "type": "text", "choices": []},
            {"key": "datum", "label": "Datum", "type": "date", "choices": []},
        ],
    )


def configure(c, org, job, types, awards):
    mapping = dict(job["mapping"])
    mapping["13"] = f"field:{awards.pk}:bezeichnung"
    mapping["14"] = f"field:{awards.pk}:datum"
    resp = c.patch(
        f"/api/orgs/{org.pk}/imports/{job['id']}/",
        {
            "mapping": mapping,
            "value_mapping": {
                "member_type": {"Akt.": str(types["aktiv"].pk), "Pass.": str(types["passiv"].pk)}
            },
        },
        content_type=JSON,
    )
    assert resp.status_code == 200, resp.json()
    return resp.json()
