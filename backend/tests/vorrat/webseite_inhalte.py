"""Gemeinsame Testvoraussetzungen, vorher in test_webseite_inhalte.py."""

import io

import pytest
from django.core.files.uploadedfile import SimpleUploadedFile
from PIL import Image

from tests.factories import give_role, make_user, make_website
from website.models import Website


@pytest.fixture
def site(orgs):
    org = orgs["a"]
    org.enabled_modules = ["members", "events", "website"]
    org.save()
    return make_website(org, public_key=Website.new_key())


def url(org, rest=""):
    return f"/api/orgs/{org.pk}/website/{rest}"


def png(size=(3000, 1500), exif=True, mode="RGB"):
    img = Image.new(mode, size, "red")
    buf = io.BytesIO()
    if exif and mode == "RGB":
        ex = Image.Exif()
        ex[0x010F] = "Kamerahersteller"
        img.save(buf, "JPEG", exif=ex)
        return SimpleUploadedFile("foto.jpg", buf.getvalue(), content_type="image/jpeg")
    img.save(buf, "PNG")
    return SimpleUploadedFile("bild.png", buf.getvalue(), content_type="image/png")


@pytest.fixture
def editor(orgs):
    user = make_user("schrift@example.org")
    give_role(user, orgs["a"], permissions=["webcontent.edit"], name="Schriftführer")
    return user
