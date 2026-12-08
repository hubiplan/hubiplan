"""Gemeinsame Testvoraussetzungen für Mannschaften und Spiele, vorher in test_spiele.py."""

import datetime

import pytest
from django.utils import timezone

from core.tenancy import tenant_context
from memberaccess.models import PortalAccess
from members.models import ContactPerson
from teams.models import Team, TeamMember
from tests.factories import give_role, make_member, make_user

JSON = "application/json"


def ok(resp, code=(200, 201)):
    assert resp.status_code in ((code,) if isinstance(code, int) else code), resp.content
    return resp.json() if resp.content else None


def bald(days=7, hour=15):
    day = timezone.localdate() + datetime.timedelta(days=days)
    return f"{day.isoformat()}T{hour:02d}:00"


@pytest.fixture
def spiel(orgs, api):
    org = orgs["a"]
    org.enabled_modules = sorted(
        {*org.enabled_modules, "events", "portal", "teams", "qualifications"}
    )
    org.member_portal_enabled = True
    org.save()
    wart = make_user("sportwart-spiele@example.org")
    give_role(wart, org, permissions=["teams.edit", "teams.view", "events.view"], name="Sportwart")
    trainerin = make_member(org, "Tanja", "Trainer", birth_date=datetime.date(1985, 3, 1))
    tom = make_member(org, "Tom", "Torwart", birth_date=datetime.date(2014, 5, 2))
    mia = make_member(org, "Mia", "Mitte", birth_date=datetime.date(2015, 8, 9))
    fremd = make_member(org, "Fritz", "Fremd", birth_date=datetime.date(1990, 1, 1))
    today = timezone.localdate()
    with tenant_context(org.pk):
        team = Team.objects.create(
            organization=org,
            name="D-Jugend",
            short_name="D1",
            season_start=today - datetime.timedelta(days=100),
            season_end=today + datetime.timedelta(days=200),
            min_players=2,
        )
        for m, role in ((trainerin, "coach"), (tom, "player"), (mia, "player")):
            TeamMember.objects.create(organization=org, team=team, membership=m, role=role)
        eltern = ContactPerson.objects.create(
            organization=org,
            membership=tom,
            first_name="Erika",
            last_name="Torwart",
            email="erika-spiele@example.org",
            is_guardian=True,
            receives_mail=True,
        )
    portal = {}
    for name, m, contact in (
        ("trainerin", trainerin, None),
        ("tom", tom, None),
        ("eltern", tom, eltern),
        ("fremd", fremd, None),
    ):
        user = make_user(f"{name}-spiele@example.org")
        access = PortalAccess.objects.create(
            organization=org, membership=m, user=user, contact_person=contact
        )
        portal[f"{name}_p"] = (api(user), f"/api/portal/{access.pk}/teams/", access)
    return {
        "org": org,
        "wart": api(wart),
        "wart_user": wart,
        "url": f"/api/orgs/{org.pk}/teams/",
        "team": team,
        "trainerin": trainerin,
        "tom": tom,
        "mia": mia,
        "fremd": fremd,
        **portal,
    }
