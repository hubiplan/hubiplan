"""Belegerkennung aus Foto oder PDF (Lückenliste 06.12.2026, Nr. 7); erfundene Daten."""

import datetime
import io
import json
import shutil

import pytest
from django.core.files.uploadedfile import SimpleUploadedFile
from PIL import Image, ImageDraw, ImageFont

from finance import belegerkennung
from tests.vorrat.auslagen import IBAN, key, ok, s  # noqa: F401

HEUTE = datetime.date(2026, 12, 7)
JSON = "application/json"
ohne_tesseract = pytest.mark.skipif(
    shutil.which("tesseract") is None, reason="Tesseract ist hier nicht installiert"
)

BON = [
    "Baumarkt Muster GmbH",
    "Hauptstr. 5, 12345 Musterstadt",
    "Tel. 0123 456789",
    "Datum: 03.12.2026 14:22",
    "Bon-Nr. 4711",
    "Schrauben 4x40        3,49",
    "Holzleim              7,99",
    "Zwischensumme        11,48",
    "SUMME EUR            11,48",
    "Bar                  20,00",
    "Rückgeld              8,52",
    "MwSt 19%  netto 9,65  1,83",
]


def foto(zeilen=BON) -> bytes:
    """Erfundener Kassenbon als JPEG, leicht schief wie ein Handyfoto."""
    try:
        schrift = ImageFont.truetype("DejaVuSansMono.ttf", 34)
    except OSError:
        schrift = ImageFont.load_default(size=34)
    bild = Image.new("L", (900, 80 + 44 * len(zeilen)), 255)
    stift = ImageDraw.Draw(bild)
    for i, zeile in enumerate(zeilen):
        stift.text((40, 40 + 44 * i), zeile, fill=0, font=schrift)
    puffer = io.BytesIO()
    bild.rotate(1.5, expand=True, fillcolor=255).save(puffer, format="JPEG", quality=85)
    return puffer.getvalue()


def test_kassenbon_text():
    vorschlag = belegerkennung.auswerten("\n".join(BON), HEUTE)
    assert vorschlag == {
        "amount": "11.48",
        "date": "2026-12-03",
        "seller": "Baumarkt Muster GmbH",
        "number": "4711",
        "iban": "",
    }


def test_rechnung_text():
    text = """Musterdruck Beispiel e.K.
    Gewerbestraße 3 · 54321 Beispielstadt
    Rechnung
    Rechnungsnummer: RE-2026/0815
    Lieferdatum: 20.11.2026
    Rechnungsdatum: 25. November 2026
    Nettobetrag 100,00 €
    Umsatzsteuer 19 % 19,00 €
    Rechnungsbetrag
    1.119,00 €
    Bitte überweisen auf DE02 1203 0000 0000 2020 51
    """
    vorschlag = belegerkennung.auswerten(text, HEUTE)
    assert vorschlag["amount"] == "1119.00"
    assert vorschlag["date"] == "2026-11-25"
    assert vorschlag["seller"] == "Musterdruck Beispiel e.K."
    assert vorschlag["number"] == "RE-2026/0815"
    assert vorschlag["iban"] == "DE02120300000000202051"


def test_nichts_sicheres_bleibt_leer():
    vorschlag = belegerkennung.auswerten("Danke für Ihren Einkauf\n31.02.2026\nDE00 1234", HEUTE)
    assert vorschlag == {"amount": "", "date": "", "seller": "", "number": "", "iban": ""}
    # Datum in der Zukunft ist eher eine Fehllesung
    assert belegerkennung.auswerten("Summe 5,00\n01.01.2031", HEUTE)["date"] == ""


@ohne_tesseract
def test_foto_wird_lokal_gelesen():
    vorschlag = belegerkennung.erkennen(foto(), "image/jpeg")
    assert vorschlag["recognized"] is True
    assert vorschlag["source"] == "ocr"
    assert vorschlag["amount"] == "11.48"
    assert vorschlag["date"] == "2026-12-03"


def test_kaputte_datei_ergibt_nichts():
    assert belegerkennung.erkennen(b"\x89PNG\r\n\x1a\nkaputt", "image/png") is None
    assert belegerkennung.erkennen(b"%PDF-1.7 kaputt", "application/pdf") is None
    assert belegerkennung.erkennen(b"<xml/>", "application/xml") is None


@ohne_tesseract
@pytest.mark.django_db
def test_buchung_aus_foto_vorschlagen(s):  # noqa: F811
    url = f"/api/orgs/{s['org'].pk}/finance/einvoice/"
    data = ok(s["kasse"].post(url, {"file": SimpleUploadedFile("bon.jpg", foto(), "image/jpeg")}))
    assert data["einvoice"] is None
    assert data["recognized"]["amount"] == "11.48"
    assert data["suggestion"] == {
        "kind": "expense",
        "date": "2026-12-03",
        "amount": "11.48",
        "counterparty": "Baumarkt Muster GmbH",
        "reference": "4711",
        "text": "Beleg 4711 Baumarkt Muster GmbH",
    }
    leer = SimpleUploadedFile("leer.jpg", foto(["Danke!"]), "image/jpeg")
    resp = s["kasse"].post(url, {"file": leer})
    assert resp.status_code == 400
    assert "weder Betrag noch Datum" in str(resp.json()["file"])


@ohne_tesseract
@pytest.mark.django_db
def test_auslage_mit_foto_zeigt_erkannten_betrag(s):  # noqa: F811
    from expenses.models import ExpenseFile

    data = {
        "purpose": "Material für den Zeltplatz",
        "purchase_date": "2026-12-03",
        "lines": json.dumps([{"amount": "11.48", "text": "Material"}]),
        "payout": "bank",
        "payee": json.dumps({"holder": "Anna Muster", "iban": IBAN}),
        "file": SimpleUploadedFile("bon.jpg", foto(), content_type="image/jpeg"),
    }
    claim = ok(s["anna"].post(s["portal"], data, **key()), 201)
    erkannt = claim["files"][0]["einvoice"]
    assert erkannt["payable"] == "11.48"
    assert erkannt["recognized"] is True
    from core.tenancy import tenant_context

    with tenant_context(s["org"].pk):
        row = ExpenseFile.objects.get(claim_id=claim["id"])
        assert row.einvoice["seller"] == "Baumarkt Muster GmbH"
