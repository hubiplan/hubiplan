# ruff: noqa: F811  (Fixtures als Parameter)
"""Gleichzeitiges Bearbeiten (core/versioning.py): Quittungen im Entwurf, Ehrungen an einem
Mitglied und der Familien- und Firmenbeitrag. Wer mit einer veralteten Fassung speichert,
bekommt 409. Erfundene Daten."""

import pytest

from core.tenancy import tenant_context
from members.models import HonoraryTitle

from .factories import make_member
from .test_m9_billing import _private, base, c, club, setup, zug  # noqa: F401  (Fixtures)
from .test_quittung import draft, q  # noqa: F401  (Fixture)

pytestmark = pytest.mark.django_db
JSON = "application/json"


def _stale(resp):
    assert resp.status_code == 409, resp.content
    assert "inzwischen geändert. Bitte neu laden." in resp.json()["detail"]


def test_quittung_veraltete_fassung(c, q):
    r = draft(c, q)
    one = f"{q['url']}{r['id']}/"
    alt = r["version"]
    resp = c.patch(one, {"purpose": "Kranz zum Volkstrauertag", "version": alt}, content_type=JSON)
    assert resp.status_code == 200, resp.content
    assert resp.json()["version"] > alt
    stale = c.patch(one, {"amount": "99.00", "version": alt}, content_type=JSON)
    _stale(stale)
    assert "Quittung" in stale.json()["detail"]
    assert c.get(one).json()["amount"] == "120.50"
    _stale(c.delete(one, {"version": alt}, content_type=JSON))
    # Ohne Fassung (App, ältere Oberfläche) wie bisher
    assert c.patch(one, {"purpose": "Kranz"}, content_type=JSON).status_code == 200


def test_ehrung_am_mitglied_veraltete_fassung(c, club):
    anna = make_member(club, "Anna", "Beispiel")
    with tenant_context(club.pk):
        title = HonoraryTitle.objects.create(organization=club, name="Ehrenmitglied")
    root = f"/api/orgs/{club.pk}/members/{anna.pk}/honorary-titles/"
    made = c.post(root, {"title": title.pk, "valid_from": "2026-10-01"}, content_type=JSON)
    assert made.status_code == 201, made.content
    award = made.json()
    one = f"{root}{award['id']}/"
    alt = award["version"]
    resp = c.patch(one, {"note": "Beschluss vom Herbst", "version": alt}, content_type=JSON)
    assert resp.status_code == 200, resp.content
    assert resp.json()["version"] > alt
    stale = c.patch(one, {"note": "Anders", "version": alt}, content_type=JSON)
    _stale(stale)
    assert "Ehrung" in stale.json()["detail"]
    _stale(c.delete(one, {"version": alt}, content_type=JSON))
    # Ohne Fassung (App beendet eine Ehrung so) wie bisher
    assert c.patch(one, {"valid_until": "2026-12-31"}, content_type=JSON).status_code == 200


def test_familienbeitrag_veraltete_fassung(c, base):
    url = f"{base}/household-fee-rules/"
    regel = {"kind": "family", "mode": "cap", "amount": "100.00"}
    # Noch nie gespeichert: keine Fassung, also auch keine Prüfung
    assert "version" not in c.get(url).json()[0]
    first = c.put(url, regel, content_type=JSON)
    assert first.status_code == 200, first.content
    alt = first.json()[0]["version"]
    resp = c.put(url, {**regel, "amount": "120.00", "version": alt}, content_type=JSON)
    assert resp.status_code == 200, resp.content
    assert resp.json()[0]["version"] > alt
    _stale(c.put(url, {**regel, "amount": "80.00", "version": alt}, content_type=JSON))
    assert c.get(url).json()[0]["amount"] == "120.00"
    # Ohne Fassung wie bisher
    assert c.put(url, {**regel, "amount": "90.00"}, content_type=JSON).status_code == 200
