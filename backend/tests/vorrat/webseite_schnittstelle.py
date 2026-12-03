"""Gemeinsame Testvoraussetzungen, vorher in test_webseite_schnittstelle.py."""

import datetime

import pytest
from django.test import Client

from access.models import Role, RoleAssignment
from core import formschutz
from organizations.models import Department, DepartmentRole
from tests.factories import make_member, make_website
from website.models import WebsiteDomain


@pytest.fixture
def setup(orgs):
    org = orgs["a"]
    org.enabled_modules = ["members", "events", "website", "honors", "awards", "chronicle"]
    org.contact_email = "info@verein-a.example.org"
    org.save()
    site = make_website(org, public_key="schluessel-a", state="public")
    WebsiteDomain.objects.create(organization=org, website=site, hostname="www.verein-a.example")
    erika = make_member(org, "Erika", "Beispiel", email="erika@example.org")
    otto = make_member(org, "Otto", "Muster", email="otto@example.org")
    chair = Role.objects.create(
        organization=org, name="1. Vorsitzende", on_website=True, website_position=1
    )
    RoleAssignment.objects.create(organization=org, role=chair, person=erika.person)
    secret = Role.objects.create(organization=org, name="Datenschutz", on_website=False)
    RoleAssignment.objects.create(organization=org, role=secret, person=otto.person)
    unit = Department.objects.create(organization=org, parent=org, name="Jägerzug")
    lead = DepartmentRole.objects.create(department=unit, name="Zugführer", on_website=True)
    from members.models import DepartmentRoleHolder

    DepartmentRoleHolder.objects.create(
        organization=org, membership=otto, role=lead, valid_from=datetime.date(2020, 1, 1)
    )
    return {"org": org, "site": site, "erika": erika, "otto": otto, "unit": unit, "chair": chair}


def get(path, **headers):
    return Client().get(f"/api/public/site/v1/{path}", **headers)


class Kontaktformular:
    """Kontaktformular der Webseite ausfüllen und abschicken"""

    def form(self, recipient, **extra):
        data = get("schluessel-a/contact/").json()
        ch = data["challenge"]
        body = {
            "recipient": recipient,
            "name": "Max Besucher",
            "email": "max@example.org",
            "subject": "Frage",
            "message": "Wann ist das nächste Schützenfest?",
            "challenge": ch["token"],
            "nonce": formschutz.solve(ch["salt"], ch["difficulty"]),
            **extra,
        }
        return body

    def post(self, body):
        return Client().post("/api/public/site/v1/schluessel-a/contact/", body, "application/json")
