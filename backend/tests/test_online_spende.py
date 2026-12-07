"""Online-Spende: öffentliche Spendenseite, Bezahlen beim Anbieter, Buchung und Zuwendung.

Die Anbieter sind nachgebaut (tests/vorrat/onlinepay_anbieter.py): Es geht keine Verbindung
nach außen.
"""

from decimal import Decimal
from types import SimpleNamespace

import pytest
from django.core.cache import cache

from core.tenancy import tenant_context
from finance.models import Booking, Donation, DonationSettings
from onlinepay.models import OnlinePayment, ProviderConfig
from tests.vorrat.m9_billing import (
    JSON,
    _private,  # noqa: F401
    base,  # noqa: F401
    c,  # noqa: F401
    club,  # noqa: F401
    setup,  # noqa: F401
    zug,  # noqa: F401
)
from tests.vorrat.onlinepay_anbieter import anbieter, einrichten  # noqa: F401
from website import home

pytestmark = pytest.mark.django_db


@pytest.fixture(autouse=True)
def _grenzen_frisch():
    cache.clear()


@pytest.fixture
def spenden(club, c, base, setup):
    """Kategorie für Spenden anlegen, Anbieter einrichten und Spenden einschalten."""
    kategorie = c.post(
        f"/api/orgs/{club.pk}/finance/categories/",
        {"name": "Spenden", "kind": "income"},
        content_type=JSON,
    ).json()["id"]
    einrichten(c, base, setup)
    resp = c.put(
        f"{base}/online-payment/",
        {"donations": True, "donation_category": kategorie},
        content_type=JSON,
    )
    assert resp.status_code == 200, resp.json()
    data = resp.json()
    key = data["donation_url"].rsplit("/", 1)[-1]
    return {"category": kategorie, "key": key, "url": f"/api/public/donate/{key}/"}


def test_einschalten_braucht_kategorie(club, c, base, setup, anbieter):
    einrichten(c, base, setup)
    resp = c.put(f"{base}/online-payment/", {"donations": True}, content_type=JSON)
    assert resp.status_code == 400
    assert "donation_category" in resp.json()
    # Ausgabe-Kategorie passt nicht
    ausgabe = c.post(
        f"/api/orgs/{club.pk}/finance/categories/",
        {"name": "Porto", "kind": "expense"},
        content_type=JSON,
    ).json()["id"]
    resp = c.put(
        f"{base}/online-payment/",
        {"donations": True, "donation_category": ausgabe},
        content_type=JSON,
    )
    assert resp.status_code == 400


def test_spendenseite_nur_wenn_eingerichtet(club, c, base, setup, anbieter, client):
    data = einrichten(c, base, setup)
    assert data["donation_url"] == ""
    with tenant_context(club.pk):
        key = ProviderConfig.objects.get().donation_key
    assert client.get(f"/api/public/donate/{key}/").status_code == 404
    assert client.get("/api/public/donate/unbekannt/").status_code == 404


def test_spende_bezahlen_buchen_und_erfassen(club, c, base, setup, anbieter, spenden, client):
    info = client.get(spenden["url"]).json()
    assert info["club"]
    assert info["provider_label"] == "Mollie"
    assert info["test_mode"] is True
    assert info["receipt"] is False
    resp = client.post(
        spenden["url"],
        {"amount": "25,00", "name": "Erika  Muster", "note": "Für die Jugend"},
        content_type=JSON,
    )
    assert resp.status_code == 201, resp.json()
    assert resp.json()["url"] == "https://www.mollie.com/checkout/test1"
    assert anbieter.amount == "25.00"
    with tenant_context(club.pk):
        op = OnlinePayment.objects.get()
        assert op.kind == OnlinePayment.Kind.DONATION
        assert op.invoice_id is None
        token = op.public_token
    # Rückkehr: noch offen, nichts gebucht
    check = f"{spenden['url']}check/"
    assert client.post(check, {"token": token}, content_type=JSON).json()["status"] == "open"
    assert client.post(check, {"token": "falsch"}, content_type=JSON).status_code == 404
    anbieter.status = "paid"
    fertig = client.post(check, {"token": token}, content_type=JSON).json()
    assert fertig == {"status": "paid", "status_label": fertig["status_label"], "amount": "25.00"}
    with tenant_context(club.pk):
        op.refresh_from_db()
        booking = Booking.objects.get(pk=op.booking_id)
        assert booking.kind == Booking.Kind.INCOME
        assert booking.amount == Decimal("25.00")
        assert booking.account_id == setup["bank"]
        assert booking.category_id == spenden["category"]
        assert booking.counterparty == "Erika Muster"
        # Modul Zuwendungsbestätigungen ist an: Spende erfasst
        donation = Donation.objects.get(pk=op.donation_id)
        assert donation.amount == Decimal("25.00")
        assert donation.donor_name == "Erika Muster"
        assert donation.booking_id == booking.pk
        assert "Für die Jugend" in donation.note
    # Zweiter Abgleich bucht nicht doppelt
    client.post(check, {"token": token}, content_type=JSON)
    with tenant_context(club.pk):
        assert Booking.objects.filter(category_id=spenden["category"]).count() == 1
    rows = c.get(f"{base}/online-payment/payments/").json()["payments"]
    assert rows[0]["kind"] == "donation"
    assert rows[0]["invoice"] is None
    assert rows[0]["recipient"] == "Erika Muster"


def test_angaben_werden_geprueft(club, c, base, setup, anbieter, spenden, client):
    def spende(**data):
        return client.post(spenden["url"], data, content_type=JSON)

    assert "amount" in spende(amount="0.50", name="Erika").json()
    assert "amount" in spende(amount="20000", name="Erika").json()
    assert "amount" in spende(amount="viel", name="Erika").json()
    assert "name" in spende(amount="10", name="  ").json()
    # Ohne Bescheid keine Zuwendungsbestätigung: Wunsch wird übergangen
    assert spende(amount="10", name="Erika", receipt=True).status_code == 201
    with tenant_context(club.pk):
        DonationSettings.objects.update_or_create(organization=club, defaults={"enabled": True})
    assert client.get(spenden["url"]).json()["receipt"] is True
    resp = spende(amount="10", name="Erika", receipt=True)
    assert resp.status_code == 400
    assert "address" in resp.json()
    assert spende(amount="10", name="Erika", receipt=True, address="Am Markt 1").status_code == 201


def test_grenze_je_adresse(club, c, base, setup, anbieter, spenden, client):
    for _ in range(10):
        assert (
            client.post(spenden["url"], {"amount": "5", "name": "E"}, content_type=JSON)
        ).status_code == 201
    resp = client.post(spenden["url"], {"amount": "5", "name": "E"}, content_type=JSON)
    assert resp.status_code == 429


def test_webseite_zeigt_knopf(club, c, base, setup, anbieter, spenden):
    site = SimpleNamespace(area=club)
    with tenant_context(club.pk):
        block = home._zeige_donation(site, {}, "", None, None, None)
    assert block["form_url"].endswith(f"/spenden/{spenden['key']}")
    c.put(f"{base}/online-payment/", {"donations": False}, content_type=JSON)
    with tenant_context(club.pk):
        assert home._zeige_donation(site, {}, "", None, None, None) is None
