"""Gemeinsame Testvoraussetzungen, vorher in test_todo_attachments.py."""

import pytest
from django.core.files.uploadedfile import SimpleUploadedFile

from tests.vorrat.todos import url


@pytest.fixture(autouse=True)
def private_root(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"


def pdf():
    return SimpleUploadedFile("protokoll.pdf", b"%PDF-1.4 erfundener Anhang", "application/pdf")


def endpoint(org, todo):
    return url(org, todo["id"]) + "attachments/"


def add(api, owner, org, todo, **extra):
    return api(owner).post(
        endpoint(org, todo), {"version": todo["version"], "file": pdf(), **extra}
    )
