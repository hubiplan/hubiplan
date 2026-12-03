"""Gemeinsame Testvoraussetzungen, vorher in test_sicherheit_1126_zugang.py."""

from __future__ import annotations

import datetime

import pytest

from core.tenancy import rls_bypass, tenant_context
from memberaccess.models import PortalAccess
from members.models import ContactPerson, DepartmentRoleHolder
from organizations.models import Department, DepartmentRole
from tests.factories import make_member, make_user
from tests.vorrat.partnerapi import club  # noqa: F401


@pytest.fixture
def ansprechpartner(orgs):
    club = orgs["a"]
    club.department_access_enabled = True
    club.member_portal_enabled = True
    club.save()
    with rls_bypass(), tenant_context(club.pk):
        dept = Department.objects.create(organization=club, name="Zug 1", self_managed=True)
        mitglied = make_member(club, "Maria", "Muster", departments=[dept])
        role = DepartmentRole.objects.create(
            organization=club, department=dept, name="Leitung", permissions=["roles.edit"]
        )
        DepartmentRoleHolder.objects.create(
            organization=club,
            membership=mitglied,
            role=role,
            valid_from=datetime.date(2020, 1, 1),
        )
        kontakt = ContactPerson.objects.create(
            organization=club,
            membership=mitglied,
            last_name="Beispiel",
            first_name="Bernd",
            receives_invoices=False,
            represents=False,
            member_access=True,
        )
        user = make_user("ansprech@example.org")
        access = PortalAccess.objects.create(
            organization=club, membership=mitglied, contact_person=kontakt, user=user
        )
    return {"user": user, "access": access, "dept": dept, "kontakt": kontakt, "mitglied": mitglied}
