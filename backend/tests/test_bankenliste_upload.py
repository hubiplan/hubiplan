"""Plattformverwaltung: Bankenliste der DK hochladen, ersetzen, löschen (nur erfundene Banken)."""

import io
import zipfile

import pytest
from django.core.cache import cache
from django.core.files.uploadedfile import SimpleUploadedFile

from audit.models import AuditEntry
from core.tenancy import tenant_context
from finance import bankenliste
from organizations.models import Organization
from tests.vorrat.bankenliste import KOPF, ZEILEN
from tests.vorrat.impressum import platform_admin  # noqa: F401

from .factories import give_role, make_user

pytestmark = pytest.mark.django_db

URL = "/api/platform/fints-bankenliste/"


def csv_bytes(zeilen=ZEILEN) -> bytes:
    return ("\r\n".join([KOPF, *zeilen]) + "\r\n").encode("cp1252")


def zip_bytes(files: dict[str, bytes]) -> bytes:
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as archive:
        for name, data in files.items():
            archive.writestr(name, data)
    return buf.getvalue()


@pytest.fixture(autouse=True)
def _fints(settings, tmp_path):
    settings.FINTS_ENABLED = True
    settings.FINTS_PRODUCT_ID = "TESTPRODUKT0000000000"
    settings.FINTS_BANK_LIST = ""
    settings.PRIVATE_ROOT = tmp_path
    cache.clear()


@pytest.fixture
def c(api, platform_admin):  # noqa: F811
    return api(platform_admin)


def hochladen(c, name, data):
    return c.post(URL, {"file": SimpleUploadedFile(name, data)})


def test_zustand_ohne_liste(c):
    data = c.get(URL).json()
    assert data["available"] is True and data["present"] is False and data["banks"] == 0
    assert data["writable"] is True


def test_zip_der_dk_wird_eingespielt(c, tmp_path):
    archiv = zip_bytes(
        {
            "liste/fints_institute.csv": csv_bytes(),
            "liste/fints_institute.xlsx": b"PK nicht gelesen",
            "../../ausbruch.pdf": b"%PDF nicht gelesen",
        }
    )
    resp = hochladen(c, "fints_institute.zip", archiv)
    assert resp.status_code == 200, resp.content
    data = resp.json()
    assert data["present"] is True and data["banks"] == 3 and data["loaded_at"]
    assert (tmp_path / "fints" / "bankenliste.csv").read_bytes() == csv_bytes()
    # Nur die eine CSV landet im Ordner, nichts aus den Pfaden der ZIP
    assert sorted(p.name for p in (tmp_path / "fints").iterdir()) == ["bankenliste.csv"]
    assert not (tmp_path.parent / "ausbruch.pdf").exists()
    assert bankenliste.lookup("99000001")["url"] == "https://fints.musterbank.example/pintan"
    # Die Antwort enthält nie Inhalte der Liste
    assert "musterbank" not in resp.content.decode().lower()


def test_csv_direkt_und_ersetzen(c):
    assert hochladen(c, "liste.csv", csv_bytes()).json()["banks"] == 3
    neu = "7;99000005;;Neue Bank;Neustadt;RZ;X;;;;https://neu.example/fints;;"
    assert hochladen(c, "liste.csv", csv_bytes([*ZEILEN, neu])).json()["banks"] == 4
    assert bankenliste.lookup("99000005")["url"] == "https://neu.example/fints"


@pytest.mark.parametrize(
    "name,data",
    [
        ("ohne.zip", zip_bytes({"liste.xlsx": b"x", "info.pdf": b"y"})),
        ("zwei.zip", zip_bytes({"a.csv": csv_bytes(), "b.csv": csv_bytes()})),
        ("kaputt.zip", b"PK\x03\x04 das ist keine ZIP-Datei"),
        ("falsch.csv", b"Name;Wert\r\nx;y\r\n"),
        ("leer.csv", (KOPF + "\r\n;;;;;;;;;;;;\r\n").encode("cp1252")),
    ],
)
def test_unbrauchbare_datei_wird_abgelehnt_alte_liste_bleibt(c, name, data):
    assert hochladen(c, "liste.csv", csv_bytes()).status_code == 200
    resp = hochladen(c, name, data)
    assert resp.status_code == 400 and resp.json()["file"], resp.content
    assert c.get(URL).json()["banks"] == 3


def test_zu_gross(c, monkeypatch):
    monkeypatch.setattr(bankenliste, "MAX_CSV", 100)
    resp = hochladen(c, "gross.zip", zip_bytes({"liste.csv": csv_bytes()}))
    assert resp.status_code == 400
    resp = hochladen(c, "gross.csv", csv_bytes())
    assert resp.status_code == 400
    monkeypatch.setattr(bankenliste, "MAX_UPLOAD", 100)
    assert hochladen(c, "gross.csv", csv_bytes()).status_code == 400
    assert c.get(URL).json()["present"] is False


def test_loeschen_und_protokoll(c):
    hochladen(c, "liste.csv", csv_bytes())
    data = c.delete(URL).json()
    assert data["present"] is False and bankenliste.lookup("99000001") is None
    platform = Organization.platform()
    with tenant_context(platform.pk):
        texte = [str(e.changes) for e in AuditEntry.objects.filter(organization=platform)]
    assert any("eingespielt (3 Banken)" in t for t in texte)
    assert any("gelöscht" in t for t in texte)
    assert not any("musterbank" in t.lower() for t in texte)


def test_nur_plattformverwaltung(api, orgs, board_a):
    assert api(board_a).get(URL).status_code == 403
    nutzer = make_user("kasse@example.org")
    give_role(nutzer, orgs["a"], ["finance.edit"])
    resp = api(nutzer).post(URL, {"file": SimpleUploadedFile("x.csv", csv_bytes())})
    assert resp.status_code == 403


def test_zweiter_faktor_noetig(c, settings):
    settings.MFA_STEP_UP = True
    assert hochladen(c, "liste.csv", csv_bytes()).status_code == 403
    assert c.delete(URL).status_code == 403
    assert c.get(URL).json()["present"] is False


def test_ohne_bankanbindung_kein_hochladen(c, settings):
    settings.FINTS_PRODUCT_ID = ""
    assert c.get(URL).json()["available"] is False
    assert hochladen(c, "liste.csv", csv_bytes()).status_code == 400


def test_ort_nicht_beschreibbar(c, settings, tmp_path):
    datei = tmp_path / "eine-datei"
    datei.write_text("x")
    settings.FINTS_BANK_LIST = str(datei / "unmoeglich" / "bankenliste.csv")
    data = c.get(URL).json()
    assert data["writable"] is False and data["custom_path"] is True
    resp = hochladen(c, "liste.csv", csv_bytes())
    assert resp.status_code == 400 and resp.json()["file"]
