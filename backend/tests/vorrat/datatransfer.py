"""Gemeinsame Testvoraussetzungen, vorher in test_datatransfer.py."""

import datetime
import io
import json
import zipfile
from decimal import Decimal

import pytest
from django.core.files.uploadedfile import SimpleUploadedFile

from core.tenancy import tenant_context
from customfields.models import FieldDefinition, FieldValue
from finance.models import Account, Booking, Category, Project, ProjectSeries
from members.models import Membership
from organizations.models import Department, DepartmentRole, Organization
from tests.factories import give_role, make_user
from tests.vorrat.m2_members import admit, make_types

JSON = "application/json"


@pytest.fixture(autouse=True)
def _eager(settings, tmp_path):
    settings.CELERY_TASK_ALWAYS_EAGER = True
    settings.PRIVATE_ROOT = tmp_path / "private"


@pytest.fixture(autouse=True)
def _on_commit_now(monkeypatch):
    # Im Test gibt es kein echtes Commit: Hintergrund-Jobs sofort ausführen
    monkeypatch.setattr("django.db.transaction.on_commit", lambda func, *a, **k: func())


@pytest.fixture
def types(orgs):
    return {key: make_types(orgs[key]) for key in ("a", "b", "c")}


@pytest.fixture
def board_fed(orgs):
    user = make_user("verband@example.org")
    give_role(user, orgs["federation"])
    return user


@pytest.fixture
def platform_admin():
    user = make_user("plattform@example.org")
    give_role(user, Organization.platform())
    return user


@pytest.fixture
def club_c(api, orgs, types, board_c):
    """Verein C (ohne Dachverband) mit Abteilung, Zusatzfeld, Mitgliedern und Kasse."""
    club = orgs["c"]
    c = api(board_c)
    with tenant_context(club.pk):
        dept = Department.objects.create(
            self_managed=True, organization=club, name="1. Zug", founding_year=1950
        )
        role = DepartmentRole.objects.create(
            organization=club, department=dept, name="Oberleutnant", permissions=[]
        )
        field = FieldDefinition.objects.create(organization=club, label="Schuhgröße", key="schuh")
    erika = admit(c, club, types["c"]["aktiv"], department_ids=[dept.pk]).json()
    admit(
        c,
        club,
        types["c"]["passiv"],
        last_name="Berg",
        first_name="Bernd",
        birth_date="1970-01-01",
        email="bernd@example.org",
    )
    with tenant_context(club.pk):
        membership = Membership.objects.get(pk=erika["id"])
        FieldValue.objects.create(
            organization=club, definition=field, person=membership.person, value="42"
        )
        from members.models import DepartmentRoleHolder

        DepartmentRoleHolder.objects.create(
            organization=club,
            membership=membership,
            role=role,
            valid_from=datetime.date(2020, 1, 1),
        )
        account = Account.objects.create(
            organization=club, name="Girokonto", opening_date=datetime.date(2024, 1, 1)
        )
        category = Category.objects.create(organization=club, name="Beiträge", kind="income")
        series = ProjectSeries.objects.create(organization=club, name="Schützenfest")
        project = Project.objects.create(
            organization=club,
            series=series,
            department=dept,
            name="Schützenfest 2024",
            starts_on=datetime.date(2024, 8, 24),
        )
        Booking.objects.create(
            project=project,
            organization=club,
            year=2024,
            number=1,
            date=datetime.date(2024, 2, 1),
            kind="income",
            amount=Decimal("30.00"),
            account=account,
            category=category,
            text="Beitrag Erika",
            membership=membership,
        )
    return {"club": club, "dept": dept, "erika": erika}


def export(client, base, **data):
    resp = client.post(f"{base}/datatransfer/exports/", data, content_type=JSON)
    assert resp.status_code == 201, resp.json()
    job = resp.json()
    detail = client.get(f"{base}/datatransfer/exports/{job['id']}/").json()
    assert detail["status"] == "done", detail
    resp = client.get(f"{base}/datatransfer/exports/{job['id']}/download/")
    assert resp.status_code == 200
    content = b"".join(resp.streaming_content)
    return content, detail


def as_doc(content: bytes) -> dict:
    if content[:2] == b"PK":
        with zipfile.ZipFile(io.BytesIO(content)) as archive:
            return json.loads(archive.read("export.json"))
    return json.loads(content)


def upload(client, base, content: bytes, filename="export.json", **options):
    resp = client.post(
        f"{base}/datatransfer/imports/",
        {"file": SimpleUploadedFile(filename, content), **options},
    )
    assert resp.status_code == 201, resp.json()
    return client.get(f"{base}/datatransfer/imports/{resp.json()['id']}/").json()
