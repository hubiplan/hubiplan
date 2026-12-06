"""Bankanbindung: FinTS-Adresse zur Bankleitzahl aus der Bankenliste des Betreibers.

Nur erfundene Banken und Beispieladressen; die echte Liste der DK gehört nicht ins Projekt.
"""

import os

import pytest
from django.core.cache import cache

from core.tenancy import tenant_context
from finance import bankenliste
from tests.vorrat.m9_billing import JSON, base, c, club, setup, zug  # noqa: F401

from .factories import give_role, make_user

pytestmark = pytest.mark.django_db

KOPF = (
    "Nr.;BLZ;BIC;Institut;Ort;RZ;Organisation;HBCI-Zugang DNS;HBCI- Zugang     IP-Adresse;"
    "HBCI-Version;PIN/TAN-Zugang URL;Version;Datum letzte Änderung"
)
MUSTER = "https://fints.musterbank.example/pintan"
ZEILEN = [
    f"1;99000001;MUSTDEXXXXX;Musterbank;Musterstadt;RZ;X;;;;{MUSTER};FinTS V3.0;",
    f"2;99000001;MUSTDEXXXXX;Musterbank Filiale;Musterdorf;RZ;X;;;;{MUSTER};FinTS V3.0;",
    ";;;;;;;;;;;;",
    "3;99000002;;Bank ohne PIN/TAN;Beispielort;RZ;X;;;;;;",
    "4;;;Ohne Bankleitzahl;Nirgendwo;RZ;X;;;;https://ohne.example/fints;;",
    "5;99000003;;Unsichere Bank;Beispielort;RZ;X;;;;http://unsicher.example/fints;;",
    "6;99000004;;Sparkasse Ödland;Größenstadt;RZ;X;;;;https://fints.oedland.example/;;",
]


def schreibe(path, zeilen=ZEILEN, kodierung="cp1252"):
    path.write_bytes(("\r\n".join([KOPF, *zeilen]) + "\r\n").encode(kodierung))


@pytest.fixture
def liste(tmp_path, settings):
    path = tmp_path / "bankenliste.csv"
    schreibe(path)
    settings.FINTS_BANK_LIST = str(path)
    return path


@pytest.fixture
def fin(club):
    return f"/api/orgs/{club.pk}/finance"


@pytest.fixture
def an(club, settings):
    settings.FINTS_ENABLED = True
    settings.FINTS_PRODUCT_ID = "TESTPRODUKT0000000000"
    cache.clear()
    with tenant_context(club.pk):
        club.bank_access_enabled = True
        club.save(update_fields=["bank_access_enabled"])


def suche(c, fin, code):
    resp = c.post(f"{fin}/bank-access/lookup/", {"bank_code": code}, content_type=JSON)
    assert resp.status_code == 200, resp.content
    return resp.json()


def test_vorschlag_zur_bankleitzahl(c, fin, an, setup, liste):
    assert suche(c, fin, "99000001") == {
        "found": True,
        "name": "Musterbank, Musterstadt",
        "url": MUSTER,
    }
    # Leerzeichen in der Eingabe stören nicht; Umlaute aus Windows-1252 bleiben erhalten
    assert suche(c, fin, "9900 0004")["name"] == "Sparkasse Ödland, Größenstadt"


def test_kein_vorschlag_bei_unbrauchbaren_zeilen(c, fin, an, setup, liste):
    for code in ("99000002", "99000003", "99000099", "1234", ""):
        assert suche(c, fin, code) == {"found": False}, code


def test_utf8_und_neue_fassung_ohne_neustart(c, fin, an, setup, liste):
    assert suche(c, fin, "99000005") == {"found": False}
    neu = "7;99000005;;Neue Bank;Neustadt;RZ;X;;;;https://neu.example/fints;;"
    schreibe(liste, [*ZEILEN, neu], "utf-8-sig")
    st = liste.stat()
    os.utime(liste, ns=(st.st_atime_ns, st.st_mtime_ns + 10_000_000_000))
    assert suche(c, fin, "99000005")["url"] == "https://neu.example/fints"
    assert suche(c, fin, "99000004")["name"] == "Sparkasse Ödland, Größenstadt"


def test_ohne_oder_mit_kaputter_liste_kein_fehler(c, fin, an, setup, settings, tmp_path):
    settings.FINTS_BANK_LIST = str(tmp_path / "fehlt.csv")
    assert suche(c, fin, "99000001") == {"found": False}
    kaputt = tmp_path / "kaputt.csv"
    kaputt.write_bytes(b"\x00\xff;nichts;passt\r\n1;2;3\r\n")
    settings.FINTS_BANK_LIST = str(kaputt)
    assert suche(c, fin, "99000001") == {"found": False}
    assert bankenliste.available() is False


def test_standardort_im_privaten_ordner(settings, tmp_path):
    settings.FINTS_BANK_LIST = ""
    settings.PRIVATE_ROOT = tmp_path
    (tmp_path / "fints").mkdir()
    schreibe(tmp_path / "fints" / "bankenliste.csv")
    assert bankenliste.lookup("99000001")["url"] == MUSTER


def test_nur_mit_schreibrecht_und_eingeschalteter_bankanbindung(
    c, fin, club, setup, liste, an, api
):
    leser = make_user("kasse-lesen@example.org")
    give_role(leser, club, ["finance.view"], name="Kassenprüfung")
    resp = api(leser).post(
        f"{fin}/bank-access/lookup/", {"bank_code": "99000001"}, content_type=JSON
    )
    assert resp.status_code == 403
    with tenant_context(club.pk):
        club.bank_access_enabled = False
        club.save(update_fields=["bank_access_enabled"])
    resp = c.post(f"{fin}/bank-access/lookup/", {"bank_code": "99000001"}, content_type=JSON)
    assert resp.status_code == 400
