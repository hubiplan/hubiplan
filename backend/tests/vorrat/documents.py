"""Gemeinsame Testvoraussetzungen, vorher in test_documents.py."""

import pytest
from django.core.files.uploadedfile import SimpleUploadedFile

from tests.factories import give_role, make_user

JSON = "application/json"


@pytest.fixture(autouse=True)
def private_root(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"


@pytest.fixture
def setup(orgs):
    for org in orgs.values():
        org.member_portal_enabled = True
        org.department_access_enabled = True
        org.save()
    return orgs


@pytest.fixture
def board_fed(setup):
    user = make_user("vorstand-bund@example.org")
    give_role(user, setup["federation"])
    return user


def pdf(name="protokoll.pdf", body=b"%PDF-1.4 erfundenes Protokoll"):
    return SimpleUploadedFile(name, body, content_type="application/pdf")


def base(org) -> str:
    return f"/api/orgs/{org.pk}/documents/"


def folder(client, b, name="Protokolle", visibility="board"):
    data = {"name": name, "visibility": visibility}
    resp = client.post(f"{b}folders/", data, content_type=JSON)
    assert resp.status_code == 201, resp.json()
    return resp.json()


def upload(client, b, folder_id, title="Protokoll JHV", file=None, **extra):
    resp = client.post(
        f"{b}folders/{folder_id}/documents/",
        {"title": title, "file": file or pdf(), **extra},
    )
    assert resp.status_code == 201, resp.json()
    return resp.json()


def body(resp) -> bytes:
    return b"".join(resp.streaming_content)
