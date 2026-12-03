"""Gemeinsame Testvoraussetzungen, vorher in test_m13_rsvp.py."""

import datetime

from django.utils import timezone

from tests.vorrat.m12_events import JSON, create

SOON = timezone.localdate() + datetime.timedelta(days=20)


def soon(hour=19, days=0) -> str:
    return f"{SOON + datetime.timedelta(days=days)}T{hour:02d}:00:00"


def rsvp_event(client, base, **data):
    payload = {
        "title": "Königsschießen",
        "starts_at": soon(14),
        "ends_at": soon(18),
        "rsvp_enabled": True,
        **data,
    }
    return create(client, base, **payload)


def portal(access) -> str:
    return f"/api/portal/{access.pk}/"


def respond(client, access, event_id, **data):
    return client.put(
        f"{portal(access)}events/{event_id}/response/",
        {"status": "yes", **data},
        content_type=JSON,
    )
