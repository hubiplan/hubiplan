"""Gemeinsame Testvoraussetzungen, vorher in test_training.py."""

import pytest

from tests.factories import give_role, make_member, make_user

JSON = "application/json"


def ok(resp, code=(200, 201)):
    assert resp.status_code in ((code,) if isinstance(code, int) else code), resp.content
    return resp.json() if resp.content else None


@pytest.fixture
def setup(orgs, api):
    from memberaccess.models import PortalAccess
    from organizations.models import Department

    org = orgs["a"]
    org.enabled_modules = sorted(
        {*org.enabled_modules, "training", "portal", "competitions", "shooting"}
    )
    org.member_portal_enabled = True
    org.department_access_enabled = True
    org.save()
    jugend = Department.objects.create(
        self_managed=True, organization=org, name="Schützenjugend", short_name="Jugend"
    )
    chef = make_user("trainer@example.org")
    give_role(chef, org, permissions=["training.edit", "training.view"], name="Sportleitung")
    leser = make_user("trainingleser@example.org")
    give_role(leser, org, permissions=["training.view"], name="Training lesen")
    people, portals = {}, {}
    for first, depts in (("Anna", [jugend]), ("Bernd", []), ("Carla", [])):
        m = make_member(org, first, "Muster", departments=depts)
        user = make_user(f"{first.lower()}-training@example.org")
        access = PortalAccess.objects.create(organization=org, membership=m, user=user)
        people[first] = m
        portals[first] = (api(user), f"/api/portal/{access.pk}/training/", access, user)
    return {
        "org": org,
        "jugend": jugend,
        "chef": api(chef),
        "leser": api(leser),
        "url": f"/api/orgs/{org.pk}/training/",
        "log": f"/api/orgs/{org.pk}/shooting-log/",
        "member_log": lambda m: f"/api/orgs/{org.pk}/members/{m.pk}/shooting-log/",
        "people": people,
        "portals": portals,
    }
