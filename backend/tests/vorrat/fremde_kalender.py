"""Gemeinsame Testvoraussetzungen, vorher in test_fremde_kalender.py."""

import datetime
import json

import pytest
from django.utils import timezone

from events import external
from tests.vorrat.m12_events import org_base

JSON = "application/json"


def soon(days: int, hour: int = 18) -> datetime.datetime:
    day = timezone.localdate() + datetime.timedelta(days=days)
    return timezone.make_aware(datetime.datetime.combine(day, datetime.time(hour)))


def vp_event(uuid, title, days=10, **extra):
    start = soon(days)
    return {
        "uuid": uuid,
        "title": title,
        "description": "Erfundener Termin",
        "start": start.isoformat(),
        "end": (start + datetime.timedelta(hours=3)).isoformat(),
        "full_day": False,
        "category_name": "Versammlung",
        "location": {
            "display_name": "Festzelt",
            "city_name": "Musterstadt",
            "zip_code": "12345",
            "street": "Am Markt",
            "house_number": "1",
        },
        "owner_name": "Vorstand",
        "register_until": None,
        "is_recurring": False,
        **extra,
    }


class FakeRemote:
    """Erfundene Gegenstelle: Vereinsplaner-Seiten und iCal-Texte."""

    def __init__(self):
        self.vp_events = []
        self.vp_status = 206
        self.ical = ""
        self.calls = []

    def __call__(self, url, headers, max_body):
        self.calls.append((url, headers))
        if url.startswith(external.VEREINSPLANER_URL):
            if self.vp_status in (401, 403):
                return self.vp_status, json.dumps({"success": False, "message": "nein"}).encode()
            page = int(url.split("page=")[1].split("&")[0])
            per = 2  # klein, damit mehrere Seiten entstehen
            chunk = self.vp_events[(page - 1) * per : page * per]
            last = max(1, -(-len(self.vp_events) // per))
            body = {
                "success": True,
                "data": chunk,
                "pagination": {
                    "current_page": page,
                    "per_page": per,
                    "total": len(self.vp_events),
                    "last_page": last,
                },
            }
            return self.vp_status, json.dumps(body).encode()
        return 200, self.ical.encode()


@pytest.fixture
def remote(monkeypatch):
    fake = FakeRemote()
    monkeypatch.setattr(external, "_get", fake)
    return fake


@pytest.fixture
def cal(orgs):
    for org in orgs.values():
        org.enabled_modules = ["members", "events"]
        org.member_portal_enabled = True
        org.save()
    return orgs


def add(client, org, **data):
    payload = {"name": "BSV Musterstadt", "kind": "vereinsplaner", "token": "tok-erfunden", **data}
    resp = client.post(f"{org_base(org)}events/external/", payload, content_type=JSON)
    assert resp.status_code == 201, resp.json()
    return resp.json()


ICS = """BEGIN:VCALENDAR\r
VERSION:2.0\r
PRODID:-//Erfunden//DE\r
BEGIN:VEVENT\r
UID:einmal@example.org\r
DTSTART;TZID=Europe/Berlin:{d1}T190000\r
DTEND;TZID=Europe/Berlin:{d1}T210000\r
SUMMARY:Vorstandssitzung\\, offen\r
LOCATION:Vereinsheim\r
DESCRIPTION:Erste Zeile\\nzweite Zeile mit langem Text, der gefaltet\r
  wird\r
BEGIN:VALARM\r
ACTION:DISPLAY\r
DESCRIPTION:nicht übernehmen\r
END:VALARM\r
END:VEVENT\r
BEGIN:VEVENT\r
UID:serie@example.org\r
DTSTART;VALUE=DATE:{d2}\r
DTEND;VALUE=DATE:{d2b}\r
RRULE:FREQ=WEEKLY;COUNT=3\r
SUMMARY:Schießabend\r
END:VEVENT\r
BEGIN:VEVENT\r
UID:serie@example.org\r
RECURRENCE-ID;VALUE=DATE:{d3}\r
DTSTART;VALUE=DATE:{d3}\r
DTEND;VALUE=DATE:{d3b}\r
SUMMARY:Schießabend fällt aus\r
STATUS:CANCELLED\r
END:VEVENT\r
END:VCALENDAR\r
"""
