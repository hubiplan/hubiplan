"""Gewöhnliche Rechnungen (PDF, Foto) im Rechnungseingang: ohne Buchung ablegen, Angaben von
Hand eintragen, freigeben, später einer Buchung zuordnen; kein Löschen nach 90 Tagen."""

# ruff: noqa: F811

import datetime
import io

import pytest
from django.core.files.uploadedfile import SimpleUploadedFile
from django.utils import timezone
from PIL import Image

from billing.incoming_check import purge_rejected
from billing.models import IncomingInvoice
from core.tenancy import tenant_context
from finance.models import Receipt

from .test_m9_billing import JSON, base, c, club, setup, zug  # noqa: F401

pytestmark = pytest.mark.django_db

PDF = b"%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF\n"


@pytest.fixture(autouse=True)
def private(settings, tmp_path):
    settings.PRIVATE_MEDIA_ROOT = tmp_path


def photo() -> bytes:
    out = io.BytesIO()
    Image.new("RGB", (8, 8), "white").save(out, "JPEG")
    return out.getvalue()


def upload(c, club, name, data, content_type):
    return c.post(
        f"/api/orgs/{club.pk}/finance/incoming/",
        {"file": SimpleUploadedFile(name, data, content_type=content_type)},
    )


def test_gewoehnliche_rechnung_ablegen_freigeben_zuordnen(c, club, setup):
    fin = f"/api/orgs/{club.pk}/finance"
    response = upload(c, club, "rechnung-getraenke.pdf", PDF, "application/pdf")
    assert response.status_code == 201, response.content
    item = response.json()
    assert item["plain"] and item["report"]["status"] == "plain"
    assert item["validation"] == "done" and item["status"] == "review"
    assert item["content_type"] == "application/pdf" and item["booking"] is None
    path = f"{fin}/incoming/{item['id']}"
    # Dieselbe Datei erzeugt keinen zweiten Eingang
    assert upload(c, club, "nochmal.pdf", PDF, "application/pdf").json()["id"] == item["id"]
    assert c.get(f"{path}/download/").content == PDF
    assert c.get(f"{path}/download/?part=view").status_code == 404

    # Ohne Betrag keine Freigabe
    approve = {"status": "approved", "note": "Lieferung geprüft"}
    assert c.post(f"{path}/review/", approve, content_type=JSON).status_code == 400
    assert c.post(f"{path}/details/", {"payable": "0"}, content_type=JSON).status_code == 400
    saved = c.post(
        f"{path}/details/",
        {
            "seller": "Getränke Muster GmbH",
            "number": "R-2026-17",
            "date": "2026-11-02",
            "due_date": "2026-11-16",
            "payable": "84.50",
        },
        content_type=JSON,
    )
    assert saved.status_code == 200, saved.content
    data = saved.json()["data"]
    assert data["seller"] == "Getränke Muster GmbH" and data["payable"] == "84.50"
    assert data["currency"] == "EUR" and data["date"] == "2026-11-02"
    assert "credit_note" not in data

    assert c.post(f"{path}/review/", approve, content_type=JSON).status_code == 200
    # Nach der Freigabe sind die Angaben fest
    assert c.post(f"{path}/details/", {"payable": "1.00"}, content_type=JSON).status_code == 400

    category = c.post(
        f"{fin}/categories/", {"name": "Getränke", "kind": "expense"}, content_type=JSON
    ).json()["id"]

    def booking(amount):
        made = c.post(
            f"{fin}/bookings/",
            {
                "date": "2026-11-10",
                "amount": amount,
                "kind": "expense",
                "category": category,
                "account": setup["bank"],
                "text": "Getränke bezahlt",
            },
            content_type=JSON,
        )
        assert made.status_code == 201, made.content
        return made.json()["id"]

    wrong, right = booking("80.00"), booking("84.50")
    assert c.post(f"{path}/link/", {"booking": wrong}, content_type=JSON).status_code == 400
    linked = c.post(f"{path}/link/", {"booking": right}, content_type=JSON)
    assert linked.status_code == 200, linked.content
    assert linked.json()["booking"] == right
    with tenant_context(club.pk):
        receipt = Receipt.objects.get(booking_id=right)
        assert receipt.content_type == "application/pdf" and receipt.einvoice == {}
        assert receipt.name == "rechnung-getraenke.pdf"
        with receipt.file.open("rb") as stream:
            assert stream.read() == PDF


def test_foto_als_rechnung_und_falsche_datei(c, club, setup):
    jpeg = photo()
    response = upload(c, club, "scan.jpg", jpeg, "image/jpeg")
    assert response.status_code == 201, response.content
    item = response.json()
    assert item["plain"] and item["content_type"] == "image/jpeg"
    path = f"/api/orgs/{club.pk}/finance/incoming/{item['id']}"
    got = c.get(f"{path}/download/")
    assert got.content == jpeg and got["Content-Type"] == "image/jpeg"
    assert "invoice.jpg" in got["Content-Disposition"]
    # Gutschrift von Hand
    saved = c.post(f"{path}/details/", {"payable": "12.00", "credit_note": True}, content_type=JSON)
    assert saved.status_code == 200 and saved.json()["data"]["credit_note"] is True
    # Als Bild gemeldet, aber kein Bild
    assert upload(c, club, "kein-bild.jpg", b"kein bild", "image/jpeg").status_code == 400
    # E-Rechnungen behalten ihren Weg: Angaben von Hand gibt es dort nicht
    broken = upload(c, club, "kaputt.xml", b"<Invoice>broken</Invoice>", "application/xml").json()
    assert not broken["plain"]
    other = f"/api/orgs/{club.pk}/finance/incoming/{broken['id']}/details/"
    assert c.post(other, {"payable": "5.00"}, content_type=JSON).status_code == 400


def test_gewoehnliche_rechnung_bleibt_nach_90_tagen(c, club, setup):
    plain = upload(c, club, "rechnung.pdf", PDF, "application/pdf").json()
    broken = upload(c, club, "kaputt.xml", b"<Invoice>broken</Invoice>", "application/xml").json()
    old = timezone.now() - datetime.timedelta(days=200)
    with tenant_context(club.pk):
        IncomingInvoice.objects.filter(pk__in=[plain["id"], broken["id"]]).update(
            created_at=old, validation="done"
        )
    purge_rejected()
    with tenant_context(club.pk):
        assert IncomingInvoice.objects.filter(pk=plain["id"]).exists()
        assert not IncomingInvoice.objects.filter(pk=broken["id"]).exists()
