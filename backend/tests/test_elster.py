"""Umsatzsteuer-Voranmeldung als Datei für Mein ELSTER (finance/elster.py): Umrechnung der
Steuernummer, Aufbau der Datei und Abruf (erfundene Steuernummern und Beträge)."""

import datetime

import pytest
from defusedxml import ElementTree as ET

from finance import elster
from tests.vorrat.umsatzsteuer import (
    Kasse,
    c,  # noqa: F401
    club,  # noqa: F401
)

pytestmark = pytest.mark.django_db
JSON = "application/json"
NS = "{http://finkonsens.de/elster/elsteranmeldung/ustva/v2026}"


@pytest.mark.parametrize(
    ("nummer", "land", "erwartet"),
    [
        ("93815/08152", "BW", "2893081508152"),
        ("181/815/08155", "BY", "9181081508155"),
        ("21/815/08150", "BE", "1121081508150"),
        ("048/815/08155", "BB", "3048081508155"),
        ("75 815 08152", "HB", "2475081508152"),
        ("02/815/08156", "HH", "2202081508156"),
        ("013 815 08153", "HE", "2613081508153"),
        ("079/815/08151", "MV", "4079081508151"),
        ("24/815/08151", "NI", "2324081508151"),
        ("133/8150/8159", "NW", "5133081508159"),
        ("22/815/0815/4", "RP", "2722081508154"),
        ("010/815/08182", "SL", "1010081508182"),
        ("201/123/12340", "SN", "3201012312340"),
        ("101/815/08154", "ST", "3101081508154"),
        ("29/815/08158", "SH", "2129081508158"),
        ("151/815/08156", "TH", "4151081508156"),
        ("5133081508159", "NW", "5133081508159"),
    ],
)
def test_steuernummer_ins_bundesschema(nummer, land, erwartet):
    assert elster.tax_number_13(nummer, land) == erwartet


@pytest.mark.parametrize(
    ("nummer", "land"),
    [
        ("133/8150/8159", ""),  # ohne Land
        ("133/8150/815", "NW"),  # eine Ziffer zu wenig
        ("93815/08152", "NW"),  # Format aus Baden-Württemberg
        ("113 815 08153", "HE"),  # Hessen beginnt mit 0
        ("5133081508159", "BY"),  # 13 Stellen aus einem anderen Land
        ("133/8150/815x", "NW"),
    ],
)
def test_falsche_steuernummer(nummer, land):
    with pytest.raises(ValueError):
        elster.tax_number_13(nummer, land)


def test_zeitraum():
    assert elster.period_code("month", 3) == "03"
    assert elster.period_code("quarter", 4) == "44"
    with pytest.raises(ValueError):
        elster.period_code("year", 1)


def _setup(c, club, **werte):
    fin = f"/api/orgs/{club.pk}/finance/settings/"
    assert c.patch(fin, {"vat_registered": True}, content_type=JSON).status_code == 200
    return c.patch(fin, werte, content_type=JSON)


def test_datei_fuer_mein_elster(c, club):
    url = f"/api/orgs/{club.pk}/finance/vat/elster/?jahr=2026&art=quarter&zeitraum=1"
    # Ohne Steuernummer keine Datei
    _setup(c, club)
    assert c.get(url).status_code == 400
    resp = _setup(c, club, vat_tax_number="133/8150/8159", vat_state="NW")
    assert resp.status_code == 200
    assert resp.json()["vat_tax_number"] == "133/8150/8159"
    assert {"value": "NW", "label": "Nordrhein-Westfalen"} in resp.json()["vat_states"]
    k = Kasse(club)
    k.buchen("business", "119.00", "19")
    k.buchen("purpose", "107.00", "7")
    k.buchen("business", "119.00", "19", kind="expense")
    resp = c.get(url)
    assert resp.status_code == 200
    assert resp["Content-Disposition"].endswith('"UStVA_2026-Q1_ELSTER.xml"')
    assert resp.content.startswith(b'<?xml version="1.0" encoding="ISO-8859-15"')
    root = ET.fromstring(resp.content)
    assert root.tag == NS + "Anmeldungssteuern" and root.get("version") == "2026"
    assert [e.tag.removeprefix(NS) for e in root] == [
        "Erstellungsdatum",
        "DatenLieferant",
        "Steuerfall",
    ]
    anm = root.find(f"{NS}Steuerfall/{NS}Umsatzsteuervoranmeldung")
    werte = [(e.tag.removeprefix(NS), e.text) for e in anm]
    assert werte == [
        ("Jahr", "2026"),
        ("Zeitraum", "41"),
        ("Steuernummer", "5133081508159"),
        ("Kz09", "00000"),
        ("Kz66", "19.00"),
        ("Kz81", "100"),
        ("Kz86", "100"),
        ("Kz83", "7.00"),
    ]
    assert root.find(f"{NS}DatenLieferant/{NS}Name").text == club.name


def test_falsche_angaben_und_kleinunternehmer(c, club):
    resp = _setup(c, club, vat_tax_number="93815/08152", vat_state="NW")
    assert resp.status_code == 400 and "vat_tax_number" in resp.json()
    assert _setup(c, club, vat_state="XX").status_code == 400
    assert _setup(c, club, vat_tax_number="133/8150/8159", vat_state="NW").status_code == 200
    # Jährlich gibt es keine Voranmeldung
    url = f"/api/orgs/{club.pk}/finance/vat/elster/?jahr=2026&art=year&zeitraum=1"
    assert c.get(url).status_code == 400
    fin = f"/api/orgs/{club.pk}/finance/settings/"
    c.patch(fin, {"vat_registered": False}, content_type=JSON)
    url = f"/api/orgs/{club.pk}/finance/vat/elster/?jahr=2026&art=month&zeitraum=1"
    assert c.get(url).status_code == 400


def test_sonderzeichen_im_namen():
    class Org:
        name = "Verein „Alte Freunde“ & Co"
        street = "Musterweg 1"
        postal_code = "12345"
        city = "Musterstadt"

    report = {
        "year": 2026,
        "period": "month",
        "index": 2,
        "lines": [
            {"code": "81", "base_euros": 0, "tax": 0},
            {"code": "86", "base_euros": 0, "tax": 0},
            {"code": "48", "base_euros": 0, "tax": None},
            {"code": "66", "base_euros": None, "tax": 0},
            {"code": "83", "base_euros": None, "tax": 0},
        ],
    }
    data = elster.ustva_xml(Org, report, "5133081508159", datetime.date(2026, 3, 5))
    assert b"&#8222;Alte Freunde&#8220; &amp; Co" in data
    root = ET.fromstring(data)
    anm = root.find(f"{NS}Steuerfall/{NS}Umsatzsteuervoranmeldung")
    # Nur Kz83, wenn alles 0 ist
    assert [e.tag.removeprefix(NS) for e in anm][-2:] == ["Kz09", "Kz83"]
    assert anm.find(f"{NS}Kz83").text == "0.00"
    assert root.find(f"{NS}Erstellungsdatum").text == "20260305"
