"""Gemeinsame Testvoraussetzungen, vorher in test_wuerden.py."""

import io

import pytest
from django.core.files.uploadedfile import SimpleUploadedFile
from openpyxl import Workbook

from honors.models import Dignity
from tests.factories import make_member, make_website


@pytest.fixture(autouse=True)
def private_root(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"


def url(org, rest=""):
    return f"/api/orgs/{org.pk}/honors/{rest}"


@pytest.fixture
def people(orgs):
    org = orgs["a"]
    return {
        "erika": make_member(org, "Erika", "Beispiel"),
        "otto": make_member(org, "Otto", "Muster"),
        "jürgen": make_member(org, "Jürgen", "Schütz"),
    }


@pytest.fixture
def koenig(orgs):
    return Dignity.objects.create(organization=orgs["a"], name="König", sort_order=1)


def xlsx(rows):
    wb = Workbook()
    ws = wb.active
    for row in rows:
        ws.append(row)
    buf = io.BytesIO()
    wb.save(buf)
    return SimpleUploadedFile("koenige.xlsx", buf.getvalue())


@pytest.fixture
def site(orgs):
    org = orgs["a"]
    org.enabled_modules = ["members", "website", "honors"]
    org.save()
    return make_website(org, public_key="schluessel-w", state="public")
