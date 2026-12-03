"""Gemeinsame Testvoraussetzungen, vorher in test_anmeldungen.py."""

import datetime

import pytest
from django.utils import timezone

from core.tenancy import tenant_context
from members.models import Household, HouseholdMember
from tests.factories import make_member, make_user
from tests.vorrat.m9_billing import c, club, setup  # noqa: F401

JSON = "application/json"


def ok(resp, code=(200, 201)):
    assert resp.status_code in ((code,) if isinstance(code, int) else code), resp.content
    return resp.json() if resp.content else None


def soon(days):
    return (timezone.now() + datetime.timedelta(days=days)).isoformat()


@pytest.fixture
def fest(club, c, setup, api):
    from memberaccess.models import PortalAccess

    club.enabled_modules = sorted(
        {*club.enabled_modules, "events", "portal", "registrations", "finance", "billing"}
    )
    club.save()
    org = f"/api/orgs/{club.pk}"
    event = ok(
        c.post(
            f"{org}/events/",
            {"title": "Vereinsausflug", "starts_at": soon(40), "ends_at": soon(40.3)},
            content_type=JSON,
        )
    )
    anna = make_member(club, "Anna", "Muster", "anna@example.org")
    kind = make_member(
        club, "Kim", "Muster", birth_date=timezone.localdate() - datetime.timedelta(days=365 * 9)
    )
    bernd = make_member(club, "Bernd", "Beispiel", "bernd@example.org")
    with tenant_context(club.pk):
        home = Household.objects.create(organization=club, name="Muster", kind="family")
        for m in (anna, kind):
            HouseholdMember.objects.create(
                organization=club,
                household=home,
                membership=m,
                kind="family",
                valid_from=datetime.date(2020, 1, 1),
            )
    portals = {}
    for m in (anna, bernd):
        user = make_user(f"{m.person.first_name.lower()}-konto@example.org")
        access = PortalAccess.objects.create(organization=club, membership=m, user=user)
        portals[m.person.first_name] = (api(user), f"/api/portal/{access.pk}/events/{event['id']}/")
    return {
        "org": org,
        "event": event,
        "url": f"{org}/events/{event['id']}/registration/",
        "anna": anna,
        "kind": kind,
        "bernd": bernd,
        "portals": portals,
        "category": setup["cat"] if "cat" in setup else None,
    }


def prices(early_until=None, early_count=None):
    return [
        {
            "name": "Erwachsene",
            "applies": "all",
            "age_from": 15,
            "steps": [
                {
                    "name": "Early Bird",
                    "amount": "29.00",
                    "until_date": early_until,
                    "until_count": early_count,
                },
                {"name": "Normal", "amount": "35.00"},
            ],
        },
        {"name": "Kinder bis 14", "age_to": 14, "steps": [{"amount": "15.00"}]},
        {"name": "Gäste", "applies": "guests", "steps": [{"amount": "40.00"}]},
    ]


def einrichten(c, fest, **extra):
    data = {"closes_at": soon(30), "capacity": 5, "prices": prices(), **extra}
    return ok(c.put(fest["url"], data, content_type=JSON))
