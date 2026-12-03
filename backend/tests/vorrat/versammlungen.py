"""Gemeinsame Testvoraussetzungen, vorher in test_versammlungen.py."""

import datetime
from zoneinfo import ZoneInfo

import pytest
from django.utils import timezone

from tests.factories import give_role, make_user

JSON = "application/json"


BERLIN = ZoneInfo("Europe/Berlin")


def at(days, hour):
    day = timezone.localdate() + datetime.timedelta(days=days)
    return datetime.datetime.combine(day, datetime.time(hour), BERLIN).isoformat()


def ok(resp, code=(200, 201)):
    assert resp.status_code in ((code,) if isinstance(code, int) else code), resp.content
    return resp.json() if resp.content else None


@pytest.fixture
def setup(orgs, api):
    org = orgs["a"]
    org.enabled_modules = sorted({*org.enabled_modules, "meetings", "events"})
    org.save()
    chef = make_user("vorsitz@example.org")
    give_role(chef, org, permissions=["meetings.edit"], name="Vorsitz")
    schrift = make_user("schrift@example.org")
    give_role(schrift, org, permissions=["meetings.edit"], name="Schriftführung")
    reader = make_user("beisitz@example.org")
    give_role(reader, org, permissions=["meetings.view"], name="Beisitz")
    return {
        "org": org,
        "chef": api(chef),
        "schrift": api(schrift),
        "reader": api(reader),
        "url": f"/api/orgs/{org.pk}/meetings/",
    }


def kind_named(client, url, name):
    return next(k for k in ok(client.get(url + "kinds/")) if k["name"] == name)


def new_meeting(s, name="Jahreshauptversammlung", **extra):
    kind = kind_named(s["chef"], s["url"], name)
    payload = {"kind": kind["id"], "starts_at": at(30, 19), "ends_at": at(30, 22), **extra}
    return ok(s["chef"].post(s["url"], payload, content_type=JSON), 201)


def release(s, meeting, resolutions):
    """Versammlung durchführen und das Protokoll mit Beschlüssen freigeben."""
    url = f"{s['url']}{meeting['id']}/"
    meeting = ok(
        s["chef"].patch(
            url,
            {"status": "held", "chair": "Erika Vorsitz", "minute_taker": "Max Schrift"},
            content_type=JSON,
        )
    )
    payload = {
        "version": meeting["version"],
        "items": [{"id": meeting["agenda"][1]["id"], "resolutions": resolutions}],
    }
    meeting = ok(s["chef"].put(url + "minutes/", payload, content_type=JSON))
    for role, wer in (("chair", "chef"), ("taker", "schrift")):
        meeting = ok(
            s[wer].post(
                url + "minutes/confirm/",
                {"version": meeting["version"], "role": role},
                content_type=JSON,
            )
        )
    assert meeting["status"] == "done"
    return meeting
