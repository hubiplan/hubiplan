# ruff: noqa: F811  (Fixtures als Parameter)
"""Gleichzeitiges Bearbeiten in der Musik (core/versioning.py): Uniformen und Auftrittsarten.
Wer mit einer veralteten Fassung speichert, bekommt 409. Erfundene Daten."""

import pytest

from .test_music import JSON, c, club, music  # noqa: F401  (Fixtures)

pytestmark = pytest.mark.django_db


def _stale(resp):
    assert resp.status_code == 409, resp.content
    assert "inzwischen geändert. Bitte neu laden." in resp.json()["detail"]


@pytest.mark.parametrize(
    "pfad, anlegen",
    [
        ("uniforms", {"name": "Sommeruniform"}),
        ("performance-kinds", {"name": "Platzkonzert"}),
    ],
)
def test_stammdaten_der_musik_veraltete_fassung(c, music, pfad, anlegen):
    base, _event = music
    made = c.post(f"{base}/{pfad}/", anlegen, content_type=JSON)
    assert made.status_code == 201, made.content
    row = made.json()
    one = f"{base}/{pfad}/{row['id']}/"
    alt = row["version"]

    resp = c.patch(one, {"name": "Neuer Name", "version": alt}, content_type=JSON)
    assert resp.status_code == 200, resp.content
    assert resp.json()["version"] > alt

    _stale(c.patch(one, {"name": "Anders", "version": alt}, content_type=JSON))
    # Ohne Fassung (ältere Oberfläche) wie bisher
    assert c.patch(one, {"name": "Dritter Name"}, content_type=JSON).status_code == 200
