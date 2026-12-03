"""Gemeinsame Testvoraussetzungen, vorher in test_m10_billing.py."""

import datetime

import pytest

from core.tenancy import tenant_context
from members.models import MemberType
from tests.factories import give_role, make_member, make_user

JSON = "application/json"


@pytest.fixture
def fed(orgs):
    fed = orgs["federation"]
    fed.enabled_modules = ["finance", "billing"]
    fed.contact_email = "kasse@bund.example.org"
    fed.save()
    for key in ("a", "b"):
        club = orgs[key]
        club.contact_email = f"verein-{key}@example.org"
        club.enabled_modules = ["finance", "members", "billing"]
        club.save()
    return fed


@pytest.fixture
def fc(api, fed):
    user = make_user("kasse@bund.example.org")
    give_role(user, fed)
    return api(user)


@pytest.fixture
def fbase(fed):
    return f"/api/orgs/{fed.pk}/billing"


def _account_and_category(c, org):
    fin = f"/api/orgs/{org.pk}/finance"
    bank = c.post(
        f"{fin}/accounts/",
        {"name": "Girokonto", "iban": "DE89370400440532013000", "opening_date": "2025-01-01"},
        content_type=JSON,
    ).json()["id"]
    cat = c.post(
        f"{fin}/categories/", {"name": "Verbandsbeiträge", "kind": "income"}, content_type=JSON
    ).json()["id"]
    return bank, cat


@pytest.fixture
def fsetup(fed, fc, fbase, orgs):
    bank, cat = _account_and_category(fc, fed)
    resp = fc.patch(
        f"{fbase}/settings/",
        {
            "account": bank,
            "category": cat,
            "club_rate_active": "10.00",
            "club_rate_passive": "4.00",
            "club_base_amount": "25.00",
        },
        content_type=JSON,
    )
    assert resp.status_code == 200, resp.json()
    resp = fc.post(
        f"{fbase}/age-rates/",
        {"name": "Jugend", "max_age": 17, "discount_percent": "50"},
        content_type=JSON,
    )
    assert resp.status_code == 201, resp.json()
    a = orgs["a"]
    with tenant_context(a.pk):
        passiv = MemberType.objects.create(organization=a, name="passiv", active=False)
        intern = MemberType.objects.create(
            organization=a, name="Gast", active=False, reported=False
        )
    make_member(a, "Anna", "Aktiv")
    make_member(a, "Bert", "Aktiv")
    make_member(a, "Jan", "Jung", birth_date=datetime.date(2012, 1, 1))
    make_member(a, "Paula", "Passiv", member_type=passiv)
    make_member(a, "Gerd", "Gast", member_type=intern)
    make_member(orgs["b"], "Bea", "Bverein")
    return {"bank": bank, "cat": cat}


@pytest.fixture
def club(orgs):
    club = orgs["c"]
    club.enabled_modules = ["finance", "members", "billing"]
    club.contact_email = "kasse@verein-c.example.org"
    club.save()
    return club


@pytest.fixture
def c(api, board_c):
    return api(board_c)
