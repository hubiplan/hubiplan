"""Bereichszugang (memberaccess/bereich.py): dieselbe Reihenfolge in allen Bereichen.

Fremde Einheit 404 (auch wenn das Modul an ist), Modul aus 404, Recht fehlt 403. Vorher prüften
Versammlungen, Material und Belegung erst das Recht und antworteten Fremden mit 403; so ließ sich
erkennen, dass es die Einheit gibt und welches Modul sie eingeschaltet hat.
"""

import pytest

from .factories import give_role, make_user

pytestmark = pytest.mark.django_db

BEREICHE = [
    # (Pfad, Module, Leserecht)
    ("meetings/", ["meetings"], "meetings.view"),
    ("materials/", ["material"], "material.view"),
    ("bookings/", ["bookings", "material"], "bookings.view"),
    ("pinboard/", ["pinboard"], "pinboard.view"),
    ("todos/", ["todos"], "todos.view"),
    ("obligations/", ["obligations"], "obligations.view"),
]


def _module_an(org, module):
    org.enabled_modules = sorted({*org.enabled_modules, *module})
    org.save()


@pytest.mark.parametrize(("pfad", "module", "recht"), BEREICHE)
def test_fremde_einheit_bekommt_404(orgs, api, pfad, module, recht):
    _module_an(orgs["a"], module)
    fremd = make_user("fremd@example.org")
    give_role(fremd, orgs["b"], permissions=[recht], name="Fremd")
    resp = api(fremd).get(f"/api/orgs/{orgs['a'].pk}/{pfad}")
    assert resp.status_code == 404, resp.content


@pytest.mark.parametrize(("pfad", "module", "recht"), BEREICHE)
def test_eigene_einheit_ohne_recht_bekommt_403(orgs, api, pfad, module, recht):
    _module_an(orgs["a"], module)
    ohne = make_user("ohne-recht@example.org")
    give_role(ohne, orgs["a"], permissions=["members.view"], name="Andere Aufgabe")
    resp = api(ohne).get(f"/api/orgs/{orgs['a'].pk}/{pfad}")
    assert resp.status_code == 403, resp.content


@pytest.mark.parametrize(("pfad", "module", "recht"), BEREICHE)
def test_eigene_einheit_mit_recht_liest(orgs, api, pfad, module, recht):
    _module_an(orgs["a"], module)
    leser = make_user("leser@example.org")
    give_role(leser, orgs["a"], permissions=[recht], name="Leser")
    resp = api(leser).get(f"/api/orgs/{orgs['a'].pk}/{pfad}")
    assert resp.status_code == 200, resp.content
