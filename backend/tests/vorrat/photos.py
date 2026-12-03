"""Gemeinsame Testvoraussetzungen, vorher in test_photos.py."""

import io

import pytest
from PIL import Image

from tests.vorrat.m2_members import admit, make_types


@pytest.fixture(autouse=True)
def _private(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"
    settings.CELERY_TASK_ALWAYS_EAGER = True


@pytest.fixture
def types(orgs):
    return {key: make_types(orgs[key]) for key in ("a", "b")}


@pytest.fixture
def member(api, orgs, types, board_a):
    return admit(api(board_a), orgs["a"], types["a"]["aktiv"]).json()


def image_file(fmt="JPEG", size=(2000, 1500), name="bild.jpg", exif_gps=True, orientation=None):
    img = Image.new("RGB", size, "red")
    img.paste(Image.new("RGB", (size[0] // 2, size[1]), "blue"), (0, 0))  # links blau
    buf = io.BytesIO()
    kwargs = {}
    if fmt == "JPEG":
        exif = Image.Exif()
        exif[0x010F] = "Kamera Testhersteller"  # Make
        if orientation:
            exif[0x0112] = orientation
        if exif_gps:
            exif[0x8825] = {1: "N", 2: (52.0, 31.0, 0.0)}  # GPS
        kwargs["exif"] = exif
    img.save(buf, fmt, **kwargs)
    buf.seek(0)
    buf.name = name
    return buf


def url(orgs, member, suffix=""):
    return f"/api/orgs/{orgs['a'].pk}/members/{member['id']}/photo/{suffix}"
