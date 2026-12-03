"""Gemeinsame Testvoraussetzungen, vorher in test_einheiten_direktmitglieder.py."""

import pytest
from django.db import connection

from core.rls import APP_ROLE
from core.tenancy import set_rls, tenant_context
from tests.factories import give_role, make_user
from tests.vorrat.m2_members import make_types

JSON = "application/json"


@pytest.fixture
def fed(orgs):
    return orgs["federation"]


@pytest.fixture
def board_fed(fed):
    user = make_user("verband@example.org")
    give_role(user, fed)
    return user


@pytest.fixture
def types(orgs, fed):
    with tenant_context(fed.pk):
        fed_types = make_types(fed)
    with tenant_context(orgs["a"].pk):
        a_types = make_types(orgs["a"])
    return {"fed": fed_types, "a": a_types}


@pytest.fixture
def rls(types, board_fed, board_a):
    """Ab hier wie im Betrieb: eingeschränkte Rolle, RLS greift."""
    with connection.cursor() as cursor:
        cursor.execute(f"SET ROLE {APP_ROLE}")
    yield
    with connection.cursor() as cursor:
        cursor.execute("RESET ROLE")
    set_rls(None, None, False)


def einschalten(c, fed):
    resp = c.patch(f"/api/orgs/{fed.pk}/", {"direct_members": True}, content_type=JSON)
    assert resp.status_code == 200, resp.json()
