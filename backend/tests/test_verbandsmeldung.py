"""Bestandsmeldung an den Landessportbund (DOSB-Schnittstelle „SV-LSB“), erfundene Mitglieder."""

import datetime

import pytest
from defusedxml import ElementTree as ET

from core.tenancy import rls_bypass, tenant_context
from members import workflows
from members.models import Person
from organizations.models import Department

from .factories import make_member

pytestmark = pytest.mark.django_db
D = datetime.date
JSON = "application/json"
KEYS = ("Typ", "Fachverband", "Jahrgang", "AnzahlM", "AnzahlW", "AnzahlD")


def _gender(member, gender: str, **more):
    with rls_bypass():
        Person.objects.filter(pk=member.person_id).update(gender=gender)
        if more:
            person = Person.objects.get(pk=member.person_id)
            for key, value in more.items():
                setattr(person, key, value)
            person.save()


@pytest.fixture
def verein(orgs):
    club = orgs["a"]
    club.enabled_modules = ["members"]
    club.lsb_report_enabled = True
    club.lsb_number = "12345"
    club.lsb_contact = "Erika Musterfrau"
    club.save()
    with tenant_context(club.pk):
        fussball = Department.objects.create(organization=club, name="Fußball", sport_code="12")
        tennis = Department.objects.create(organization=club, name="Tennis", sport_code="35")
        skat = Department.objects.create(organization=club, name="Skat")
    kai = make_member(club, "Kai", "Klein", birth_date=D(2019, 6, 1), departments=[fussball])
    jana = make_member(
        club, "Jana", "Jung", birth_date=D(2011, 1, 1), departments=[fussball, tennis]
    )
    mia = make_member(club, "Mia", "Mitte", birth_date=D(2011, 5, 5), departments=[skat])
    ohne = make_member(club, "Olaf", "Ohne", birth_date=None)
    otto = make_member(club, "Otto", "Alt", birth_date=D(1950, 3, 3))
    weg = make_member(club, "Wim", "Weg", birth_date=D(1980, 1, 1), departments=[tennis])
    _gender(kai, "männlich")
    _gender(jana, "weiblich")
    _gender(mia, "divers")
    _gender(ohne, "männlich", birth_date=None)
    _gender(otto, "")
    _gender(weg, "männlich")
    with tenant_context(club.pk):
        workflows.exit_membership(weg, D(2026, 1, 1), "exit")
    return {"club": club, "fussball": fussball, "tennis": tennis, "skat": skat}


def url(club, rest=""):
    return f"/api/orgs/{club.pk}/members/statistics/verbandsmeldung/{rest}"


def test_zahlen_je_jahrgang_und_fachverband(api, board_a, verein):
    resp = api(board_a).get(url(verein["club"]), {"stichtag": "2026-01-01"})
    assert resp.status_code == 200, resp.content
    data = resp.json()
    assert data["persons"] == 5
    assert data["counted"] == 3
    assert data["no_birth"] == 1
    assert data["no_gender"] == 1
    assert data["total"] == [
        {"year": 2011, "counts": [0, 1, 1]},
        {"year": 2019, "counts": [1, 0, 0]},
    ]
    feds = {f["code"]: f["years"] for f in data["federations"]}
    # Jana zählt bei Fußball und Tennis, insgesamt einmal
    assert feds["12"] == [{"year": 2011, "counts": [0, 1, 0]}, {"year": 2019, "counts": [1, 0, 0]}]
    assert feds["35"] == [{"year": 2011, "counts": [0, 1, 0]}]
    text = " ".join(data["warnings"])
    assert "ohne Geburtsdatum" in text
    assert "„Skat“ hat keinen Fachverband" in text


def test_xml_datei(api, board_a, verein):
    resp = api(board_a).get(url(verein["club"]), {"stichtag": "2026-01-01", "als": "xml"})
    assert resp.status_code == 200
    assert resp["Content-Disposition"].startswith("attachment;")
    root = ET.fromstring(resp.content)
    assert root.tag == "Mitglieder"
    assert root.findtext("Software/Schluessel") == "HUBIplan"
    assert root.findtext("Verein/Nummer") == "12345"
    assert root.findtext("Verein/Ansprechpartner") == "Erika Musterfrau"
    rows = [
        tuple(
            z.findtext(k) or ""
            for k in ("Typ", "Fachverband", "Jahrgang", "AnzahlM", "AnzahlW", "AnzahlD")
        )
        for z in root.findall("Zahlen")
    ]
    assert ("A", "", "2011", "0", "1", "1") in rows
    assert ("B", "12", "2019", "1", "0", "0") in rows
    assert ("B", "35", "2011", "0", "1", "0") in rows
    assert len(rows) == 5


def test_fachverband_des_vereins_fuer_rest(api, board_a, verein):
    club = verein["club"]
    resp = api(board_a).post(
        url(club, "angaben/"),
        {"sport_code": "40", "departments": [{"id": verein["skat"].pk, "sport_code": "77"}]},
        content_type=JSON,
    )
    assert resp.status_code == 200, resp.content
    assert resp.json()["sport_code"] == "40"
    data = api(board_a).get(url(club), {"stichtag": "2026-01-01"}).json()
    feds = {f["code"]: f["count"] for f in data["federations"]}
    assert feds["77"] == 1
    assert not any("keinen Fachverband" in w for w in data["warnings"])


def test_falscher_code(api, board_a, verein):
    resp = api(board_a).post(
        url(verein["club"], "angaben/"), {"sport_code": "12a"}, content_type=JSON
    )
    assert resp.status_code == 400


def test_nur_mit_rechten(api, board_c, verein):
    resp = api(board_c).get(url(verein["club"]))
    assert resp.status_code in (403, 404)


def test_nur_mit_schalter(api, board_a, verein):
    club = verein["club"]
    club.lsb_report_enabled = False
    club.save(update_fields=["lsb_report_enabled"])
    assert api(board_a).get(url(club)).status_code == 404
    assert api(board_a).get(url(club, "angaben/")).status_code == 404
