"""Gemeinsame Testvoraussetzungen, vorher in test_m12_events.py."""

import datetime

import pytest
from django.utils import timezone

from core.tenancy import rls_bypass
from memberaccess.models import PortalAccess
from members.models import DepartmentRoleHolder
from organizations.models import Department, DepartmentRole
from tests.factories import give_role, make_member, make_user

JSON = "application/json"


TZ = timezone.get_current_timezone()


def at(*args) -> datetime.datetime:
    return timezone.make_aware(datetime.datetime(*args), TZ)


@pytest.fixture(autouse=True)
def private_root(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"


@pytest.fixture
def cal(orgs):
    for org in orgs.values():
        # Wie nach der Modul-Migration: Rundschreiben, Dokumente, Aufgaben bleiben an
        org.enabled_modules = ["members", "events", "circulars", "docs", "todos", "awards"]
        org.member_portal_enabled = True
        org.department_access_enabled = True
        org.save()
    return orgs


@pytest.fixture
def board_fed(cal):
    user = make_user("vorstand-bund@example.org")
    give_role(user, cal["federation"])
    return user


@pytest.fixture
def zug(cal):
    return Department.objects.create(
        self_managed=True, organization=cal["a"], name="Jägerzug", founding_year=1950
    )


@pytest.fixture
def zug2(cal):
    return Department.objects.create(
        self_managed=True, organization=cal["a"], name="Grenadiere", founding_year=1960
    )


def create(client, base, **data):
    payload = {
        "title": "Termin",
        "starts_at": "2026-06-13T14:00:00",
        "ends_at": "2026-06-13T18:00:00",
        "visibility": "members",
        **data,
    }
    resp = client.post(f"{base}events/", payload, content_type=JSON)
    assert resp.status_code == 201, resp.json()
    return resp.json()


def org_base(org) -> str:
    return f"/api/orgs/{org.pk}/"


def titles(client, base, frm="2026-01-01", to="2026-12-31") -> list[str]:
    resp = client.get(f"{base}events/?from={frm}&to={to}")
    assert resp.status_code == 200, resp.content
    return [i["title"] for i in resp.json()["items"]]


# Testvorbereitung unter rls_bypass (Gesamtaudit 15.11., AZ-04)
@rls_bypass()
def member_with_access(club, first, depts=(), user_email=None):
    m = make_member(club, first, "Muster", departments=depts)
    user = make_user(user_email or f"{first.lower()}@example.org")
    access = PortalAccess.objects.create(organization=club, membership=m, user=user)
    return m, user, access


def dept_role(dept, membership, perms):
    role = DepartmentRole.objects.create(
        department=dept, name=f"Rolle {len(perms)}", permissions=perms
    )
    DepartmentRoleHolder.objects.create(
        organization=dept.organization,
        membership=membership,
        role=role,
        valid_from=datetime.date(2020, 1, 1),
    )
    return role
