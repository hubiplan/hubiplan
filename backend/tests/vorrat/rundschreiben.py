"""Gemeinsame Testvoraussetzungen, vorher in test_rundschreiben.py."""

import datetime

import pytest

from members.models import ContactDetails
from tests.factories import make_member
from tests.vorrat.m12_events import JSON, cal, zug, zug2  # noqa: F401


def base(org) -> str:
    return f"/api/orgs/{org.pk}/circulars/"


def draft(client, url, **data) -> dict:
    payload = {"subject": "Einladung", "body": "Hallo {Vorname},\n\nbis bald!", **data}
    resp = client.post(url, payload, content_type=JSON)
    assert resp.status_code == 201, resp.json()
    return resp.json()


def preview(client, url, pk) -> dict:
    resp = client.get(f"{url}{pk}/recipients/")
    assert resp.status_code == 200, resp.json()
    return resp.json()


def send(client, url, pk, capture, settings):
    settings.CELERY_TASK_ALWAYS_EAGER = True
    with capture(execute=True):
        resp = client.post(f"{url}{pk}/send/", content_type=JSON)
    assert resp.status_code == 200, resp.json()
    return resp.json()


def without_email(membership):
    ContactDetails.objects.filter(person=membership.person).update(email="")


@pytest.fixture
def members(cal, zug, zug2):
    club = cal["a"]
    return {
        "anna": make_member(club, "Anna", "Adler", departments=[zug]),
        "bernd": make_member(club, "Bernd", "Berg", departments=[zug2]),
        "clara": make_member(
            club,
            "Clara",
            "Christ",
            departments=[zug],
            birth_date=datetime.date(2012, 3, 1),
        ),
    }
