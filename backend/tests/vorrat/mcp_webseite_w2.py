"""Gemeinsame Testvoraussetzungen, vorher in test_mcp_webseite_w2.py."""

from __future__ import annotations

import io
import json

import pytest
from django.core.files.uploadedfile import SimpleUploadedFile
from PIL import Image

from tests.factories import give_role, make_user
from tests.vorrat.mcp_verein import club, site  # noqa: F401
from website.models import WebsiteImage


@pytest.fixture(autouse=True)
def private_root(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"


@pytest.fixture
def manager(club):  # noqa: F811
    user = make_user("ki-vorstand@example.org", first_name="Max", last_name="Muster")
    give_role(user, club, permissions=["website.edit", "mcp.connect"], name="Webseite")
    return user


def picture(fmt="PNG", size=(400, 300)) -> bytes:
    buf = io.BytesIO()
    Image.new("RGB", size, "blue").save(buf, fmt)
    return buf.getvalue()


def data_of(text: str):
    """JSON-Teil einer Werkzeugantwort (nach der ersten Leerzeile)."""
    return json.loads(text.split("\n\n", 1)[1])


def add_image(site, user, **extra) -> WebsiteImage:  # noqa: F811
    from website import content

    upload = SimpleUploadedFile("baum.png", picture(), content_type="image/png")
    image = content.store_image(site, upload, extra.get("caption", ""), "", user)
    for key, value in extra.items():
        setattr(image, key, value)
    image.save()
    return image
