# ruff: noqa: F811  (Fixtures als Parameter)
"""Gleichzeitiges Bearbeiten (core/versioning.py) bei den Rollen der Untereinheiten: in den
Einstellungen des Vereins und im Bereich der Untereinheit selbst. Wer mit einer veralteten
Fassung speichert, bekommt 409. Erfundene Daten."""

import pytest

from organizations.models import DepartmentRole

from .test_m7_access import club, kassierer, zug  # noqa: F401  (Fixtures)

pytestmark = pytest.mark.django_db
JSON = "application/json"


def _stale(resp):
    assert resp.status_code == 409, resp.content
    assert "inzwischen geändert. Bitte neu laden." in resp.json()["detail"]


def test_rolle_der_untereinheit_in_den_einstellungen(api, club, zug, board_a):
    c = api(board_a)
    root = f"/api/orgs/{club.pk}/department-roles/"
    made = c.post(root, {"department": zug.pk, "name": "Fahnenträger"}, content_type=JSON)
    assert made.status_code == 201, made.content
    role = made.json()
    one = f"{root}{role['id']}/"
    alt = role["version"]
    resp = c.patch(one, {"name": "Fahnenoffizier", "version": alt}, content_type=JSON)
    assert resp.status_code == 200, resp.content
    assert resp.json()["version"] > alt
    _stale(c.patch(one, {"name": "Anders", "version": alt}, content_type=JSON))
    _stale(c.delete(one, {"version": alt}, content_type=JSON))
    # Ohne Fassung (ältere Oberfläche) wie bisher
    assert c.patch(one, {"name": "Fähnrich"}, content_type=JSON).status_code == 200


def test_rolle_im_bereich_der_untereinheit(api, club, zug, kassierer):
    eigene = DepartmentRole.objects.get()
    eigene.permissions = [*eigene.permissions, "dept.roles.manage"]
    eigene.save()
    c = api(kassierer)
    root = f"/api/depts/{zug.pk}/roles/"
    made = c.post(root, {"name": "Zugführer", "permissions": []}, content_type=JSON)
    assert made.status_code == 201, made.content
    role = made.json()
    one = f"{root}{role['id']}/"
    alt = role["version"]
    # Zwei Personen haken nacheinander verschiedene Rechte an: Die zweite kennt den Stand
    # der ersten nicht und würde deren Haken sonst wieder entfernen.
    resp = c.patch(one, {"permissions": ["dept.members.view"], "version": alt}, content_type=JSON)
    assert resp.status_code == 200, resp.content
    neu = resp.json()["version"]
    assert neu > alt
    _stale(c.patch(one, {"permissions": ["dept.members.edit"], "version": alt}, content_type=JSON))
    # Gespeichert wird das Recht ohne die Vorsilbe „dept.“
    assert DepartmentRole.objects.get(pk=role["id"]).permissions == ["members.view"]
    _stale(c.delete(one, {"version": alt}, content_type=JSON))
    assert c.delete(one, {"version": neu}, content_type=JSON).status_code == 204
