"""Gemeinsame Testvoraussetzungen, vorher in test_buchungen.py."""

import datetime
from zoneinfo import ZoneInfo

import pytest
from django.utils import timezone

from materials.models import MaterialItem
from tests.factories import give_role, make_user

JSON = "application/json"


BERLIN = ZoneInfo("Europe/Berlin")


ADDRESS = {"street": "Musterweg 1", "postal_code": "12345", "city": "Musterstadt", "country": "DE"}


def at(days, hour):
    day = timezone.localdate() + datetime.timedelta(days=days)
    return datetime.datetime.combine(day, datetime.time(hour), BERLIN).isoformat()


@pytest.fixture
def setup(orgs, api):
    org = orgs["a"]
    org.enabled_modules = sorted(
        set(org.enabled_modules) | {"material", "infrastructure", "events", "bookings"}
    )
    org.save()
    admin = make_user("verwalter@example.org")
    give_role(admin, org, permissions=["infrastructure.edit", "material.edit", "events.edit"])
    member = make_user("schuetze@example.org")
    give_role(member, org, permissions=["bookings.view"], name="Schütze")
    rules = {"enabled": True, "approval": True, "buffer_after": 30}
    house = MaterialItem.objects.create(
        organization=org,
        kind="facility",
        title="Schützenhaus",
        description="Vereinsheim",
        location_kind="address",
        address=ADDRESS,
        facility_type="building",
        booking_rules=rules,
    )
    hall, stand = (
        MaterialItem.objects.create(
            organization=org,
            kind="facility",
            title=title,
            description="x",
            location_kind="facility",
            facility=house,
            facility_type="room",
            booking_rules=rules,
        )
        for title in ("Saal", "Stand")
    )
    return {
        "org": org,
        "admin": api(admin),
        "member": api(member),
        "url": f"/api/orgs/{org.pk}/bookings/",
        "house": house,
        "hall": hall,
        "stand": stand,
    }


def book(client, url, item, start, end, **kwargs):
    return client.post(
        url,
        {"item": item.pk, "title": "Training", "starts_at": start, "ends_at": end, **kwargs},
        content_type=JSON,
    )
