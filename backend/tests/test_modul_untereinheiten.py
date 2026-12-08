"""Untereinheiten: Teilmenge der Module des Vereins (Modulverzeichnis, M5).

Erfundene Daten."""

import pytest

from access.modules import MODULE_IDS, active_modules, module_on
from access.views import organization_summary
from core.tenancy import rls_bypass
from memberaccess.services import DepartmentContext
from organizations.models import Department
from portal.department_views import department_summary

pytestmark = pytest.mark.django_db
JSON = "application/json"


@pytest.fixture
def club(orgs):
    org = orgs["a"]
    org.enabled_modules = ["members", "events", "todos", "finance", "tax"]
    org.save()
    return org


def test_teilmenge_je_untereinheit(club, board_a, api):
    with rls_bypass():
        zug = Department.objects.create(
            organization=club, name="Jägerzug", founding_year=1950, own_workspace=True
        )
        gruppe = Department.objects.create(
            organization=club, parent=zug, name="Fahnengruppe", founding_year=1970
        )
    assert module_on(zug, "todos") and module_on(gruppe, "todos")
    assert "tax" in organization_summary(zug, set())["modules"]
    url = f"/api/orgs/{club.pk}/departments/{zug.pk}/"
    resp = api(board_a).patch(url, {"unit_hidden_modules": ["tax", "todos", "todos"]}, JSON)
    assert resp.status_code == 200, resp.content
    assert resp.json()["unit_hidden_modules"] == ["tax", "todos"]
    with rls_bypass():
        zug.refresh_from_db()
        gruppe = Department.objects.get(pk=gruppe.pk)
    # Ausgeblendet gilt auch darunter; der Verein selbst ist nicht betroffen
    assert not module_on(zug, "todos") and not module_on(gruppe, "todos")
    assert module_on(zug, "events") and module_on(club, "todos")
    # Im Arbeitsbereich mit eigener Kasse fehlt jetzt Steuern & Gemeinnützigkeit
    assert "tax" not in organization_summary(zug, set())["modules"]
    # Eigene Module der Untereinheit (Kasse) und Unbekanntes lassen sich nicht ausblenden
    for wrong in (["finance"], ["gibt_es_nicht"]):
        resp = api(board_a).patch(url, {"unit_hidden_modules": wrong}, JSON)
        assert resp.status_code == 400, wrong


def test_zugang_der_untereinheit_kennt_nur_wirksame_module(club):
    """Der Zugang einer Untereinheit nennt die wirksamen Module in einer Liste. Für die
    Untereinheit ausgeblendete Module fehlen dort, Einzelfelder je Modul gibt es nicht mehr
    (Prüfung der Modularisierung 08.12.2026, T2)."""
    club.enabled_modules = ["members", "events", "helpers", "todos", "finance"]
    club.save()
    with rls_bypass():
        zug = Department.objects.create(
            organization=club,
            name="Jägerzug",
            founding_year=1950,
            unit_hidden_modules=["helpers"],
        )
        summary = department_summary(DepartmentContext(zug, club, 0, set()))
    assert "events" in summary["modules"]
    assert "helpers" not in summary["modules"]
    assert not [k for k in summary if k.endswith("_enabled")]


def test_wirksame_module_wie_einzelabfrage(club):
    """active_modules liefert genau die Module, für die module_on gilt (T1)."""
    with rls_bypass():
        zug = Department.objects.create(
            organization=club,
            name="Jägerzug",
            founding_year=1950,
            own_workspace=True,
            unit_hidden_modules=["todos"],
        )
        gruppe = Department.objects.create(
            organization=club, parent=zug, name="Fahnengruppe", founding_year=1970
        )
        for org in (club, zug, gruppe):
            assert active_modules(org) == {m for m in MODULE_IDS if module_on(org, m)}
    assert "todos" not in active_modules(gruppe) and "todos" in active_modules(club)
    assert active_modules(None) == set()
