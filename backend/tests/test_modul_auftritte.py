"""Auftritte sind ein eigenes Modul (Prüfung der Modularisierung 08.12.2026, F4).

Auftritte mit Anfrage, Vertrag, Besetzung, Gage, Abrechnung und Auszahlung brauchen nicht nur
eine Kapelle: Tanzgarden, Spielmannszüge, Chöre und Theatergruppen treten auch auf. Musik behält
Proben, Notenausgabe und Live-Pult. Mitwirkende, Abwesenheiten, Instrumentenliste und
Besetzungsvorlagen gehören beiden Modulen.
"""

import pytest

from access.catalog import catalog_for
from access.modules import MODULE_BY_ID, MODULES_SCHEMA, upgrade_modules

pytestmark = pytest.mark.django_db

AUFTRITTE = ("performances/", "performance-kinds/", "uniforms/", "fee-templates/")
MUSIK = ("rehearsals/", "practice/", "loans/")
BEIDE = ("musicians/", "absences/", "instruments/", "ensemble-templates/", "skills/")


def _modules(org, ids):
    org.enabled_modules = sorted(ids)
    org.save(update_fields=["enabled_modules"])


def _status(client, org, paths):
    return {p: client.get(f"/api/orgs/{org.pk}/music/{p}").status_code for p in paths}


def test_auftritte_brauchen_keine_musik():
    modul = MODULE_BY_ID["performances"]
    assert modul.group == "branches"
    assert modul.requires == ("events",)
    assert "performances" not in MODULE_BY_ID["music"].requires


def test_altstand_mit_musik_bekommt_auftritte():
    assert MODULES_SCHEMA >= 8
    assert "performances" in upgrade_modules({"music", "events", "scores"}, 7)
    assert "performances" not in upgrade_modules({"events"}, 7)
    assert "performances" not in upgrade_modules({"music"}, 8) - {"music"}


def test_nur_auftritte_ohne_proben(orgs, board_a, api):
    org = orgs["a"]
    client = api(board_a)
    _modules(org, {"members", "events", "finance", "performances"})
    assert set(_status(client, org, AUFTRITTE + BEIDE).values()) == {200}
    assert set(_status(client, org, MUSIK).values()) == {404}


def test_nur_musik_ohne_auftritte(orgs, board_a, api):
    org = orgs["a"]
    client = api(board_a)
    _modules(org, {"members", "events", "scores", "finance", "music"})
    assert set(_status(client, org, MUSIK + BEIDE).values()) == {200}
    assert set(_status(client, org, AUFTRITTE).values()) == {404}


def test_ohne_beide_antwortet_nichts(orgs, board_a, api):
    org = orgs["a"]
    client = api(board_a)
    _modules(org, {"members", "events", "scores", "finance"})
    assert set(_status(client, org, AUFTRITTE + MUSIK + BEIDE).values()) == {404}


def test_rechtebereich_gilt_fuer_beide_module(orgs):
    org = orgs["a"]
    for ids, sichtbar in (
        ({"members", "events", "performances"}, True),
        ({"members", "events", "scores", "music"}, True),
        ({"members", "events", "scores"}, False),
    ):
        _modules(org, ids)
        assert ("music" in {a["id"] for a in catalog_for("club", org)}) is sichtbar, ids
