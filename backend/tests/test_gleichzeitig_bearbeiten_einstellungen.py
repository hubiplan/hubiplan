# ruff: noqa: F811  (Fixtures als Parameter)
"""Gleichzeitiges Bearbeiten in den Einstellungen (core/versioning.py): Orte, Rollen,
Zusatzfelder und Ermäßigungen der Beitragsnachweise. Wer mit einer veralteten Fassung
speichert, bekommt 409. Erfundene Daten."""

import pytest

from .test_beitragsnachweise import rabatt  # noqa: F401  (Fixture)
from .test_m9_billing import _private, base, c, club, setup, zug  # noqa: F401  (Fixtures)
from .test_orte import setup as orte  # noqa: F401  (Fixture)

pytestmark = pytest.mark.django_db
JSON = "application/json"


def _stale(resp):
    assert resp.status_code == 409, resp.content
    assert "inzwischen geändert. Bitte neu laden." in resp.json()["detail"]


def _pruefe(c, one, row, feld, werte):
    """Mit der geladenen Fassung speichern geht einmal; danach ist sie veraltet."""
    alt = row["version"]
    resp = c.patch(one, {feld: werte[0], "version": alt}, content_type=JSON)
    assert resp.status_code == 200, resp.content
    assert resp.json()["version"] > alt
    _stale(c.patch(one, {feld: werte[1], "version": alt}, content_type=JSON))
    # Ohne Fassung (ältere Oberfläche) wie bisher
    assert c.patch(one, {feld: werte[2]}, content_type=JSON).status_code == 200


def test_ort_veraltete_fassung(orte):
    s = orte
    made = s["chef"].post(s["url"], {"name": "Schützenhaus"}, content_type=JSON)
    assert made.status_code == 201, made.content
    place = made.json()
    one = f"{s['url']}{place['id']}/"
    _pruefe(s["chef"], one, place, "directions", ["Hinter der Halle", "Anders", "Am Tor"])
    _stale(s["chef"].delete(one, {"version": place["version"]}, content_type=JSON))


def test_rolle_veraltete_fassung(api, orgs, board_a):
    c = api(board_a)
    root = f"/api/orgs/{orgs['a'].pk}/roles/"
    made = c.post(root, {"name": "Festausschuss"}, content_type=JSON)
    assert made.status_code == 201, made.content
    role = made.json()
    _pruefe(c, f"{root}{role['id']}/", role, "name", ["Festkomitee", "Anders", "Festrat"])


def test_zusatzfeld_veraltete_fassung(api, orgs, board_a):
    c = api(board_a)
    root = f"/api/orgs/{orgs['a'].pk}/fields/"
    made = c.post(root, {"label": "Schuhgröße", "field_type": "number"}, content_type=JSON)
    assert made.status_code == 201, made.content
    field = made.json()
    _pruefe(c, f"{root}{field['id']}/", field, "label", ["Schuhgröße EU", "Anders", "Größe"])


def test_ermaessigung_veraltete_fassung(c, club, rabatt):
    one = f"/api/orgs/{club.pk}/fee-proofs/discounts/{rabatt['id']}/"
    _pruefe(c, one, rabatt, "name", ["Studierende und Azubis", "Anders", "In Ausbildung"])
    _stale(c.delete(one, {"version": rabatt["version"]}, content_type=JSON))
