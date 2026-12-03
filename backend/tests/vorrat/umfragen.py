"""Gemeinsame Testvoraussetzungen, vorher in test_umfragen.py."""

import datetime

import pytest
from django.utils import timezone

from tests.factories import give_role, make_member, make_user

JSON = "application/json"


def ok(resp, code=(200, 201)):
    assert resp.status_code in ((code,) if isinstance(code, int) else code), resp.content
    return resp.json() if resp.content else None


def later(days=7):
    return (timezone.now() + datetime.timedelta(days=days)).isoformat()


@pytest.fixture
def setup(orgs, api):
    from memberaccess.models import PortalAccess

    org = orgs["a"]
    org.enabled_modules = sorted({*org.enabled_modules, "surveys", "events", "portal"})
    org.member_portal_enabled = True
    org.save()
    chef = make_user("schriftfuehrer@example.org")
    give_role(chef, org, permissions=["surveys.edit", "surveys.view"], name="Schriftführer")
    reader = make_user("beisitz@example.org")
    give_role(reader, org, permissions=["surveys.view"], name="Beisitz")
    people = {}
    portals = {}
    for first in ("Anna", "Bernd", "Carla", "Dieter"):
        m = make_member(org, first, "Muster", email=f"{first.lower()}@example.org")
        user = make_user(f"{first.lower()}-konto@example.org")
        access = PortalAccess.objects.create(organization=org, membership=m, user=user)
        people[first] = m
        portals[first] = (api(user), f"/api/portal/{access.pk}/surveys/")
    return {
        "org": org,
        "chef": api(chef),
        "reader": api(reader),
        "url": f"/api/orgs/{org.pk}/surveys/",
        "people": people,
        "portals": portals,
    }


def new_survey(s, questions, **extra):
    data = {"title": "Ausflug 2099", "closes_at": later(), "questions": questions, **extra}
    return ok(s["chef"].post(s["url"], data, content_type=JSON))


def start(s, survey):
    return ok(s["chef"].post(f"{s['url']}{survey['id']}/start/"))


def answer(s, who, survey, answers, code=(200, 201)):
    client, url = s["portals"][who]
    return ok(
        client.post(f"{url}{survey['id']}/answer/", {"answers": answers}, content_type=JSON),
        code,
    )


def mehr_leute(s, *names):
    """Weitere Mitglieder mit Mitgliederbereich (anonyme Ergebnisse brauchen fünf Antworten)."""
    from django.test import Client

    from memberaccess.models import PortalAccess

    for first in names:
        m = make_member(s["org"], first, "Muster", email=f"{first.lower()}@example.org")
        user = make_user(f"{first.lower()}-konto@example.org")
        access = PortalAccess.objects.create(organization=s["org"], membership=m, user=user)
        client = Client()
        client.force_login(user)
        s["people"][first] = m
        s["portals"][first] = (client, f"/api/portal/{access.pk}/surveys/")
