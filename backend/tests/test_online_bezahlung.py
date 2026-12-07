"""Online-Bezahlung: Anbieter je Verein, Bezahlen im Mitgliederbereich, Abgleich und Buchung.

Die Anbieter sind nachgebaut (``Anbieter``): Es geht keine Verbindung nach außen.
"""

import json
import urllib.parse
import uuid
from decimal import Decimal

import pytest
from django.db import connection

from billing.models import Invoice, Payment
from core.tenancy import rls_bypass, tenant_context
from finance.models import Booking
from memberaccess.models import PortalAccess
from onlinepay import providers
from onlinepay.models import OnlinePayment, ProviderConfig
from tests.vorrat.m9_billing import (
    JSON,
    _private,  # noqa: F401
    base,  # noqa: F401
    c,  # noqa: F401
    club,  # noqa: F401
    members,  # noqa: F401
    setup,  # noqa: F401
    start_run,
    zug,  # noqa: F401
)

pytestmark = pytest.mark.django_db

SCHLUESSEL = "test_Xk29fqPwL0mZ"


class Anbieter:
    """Nachgebaute Schnittstellen von Mollie, Stripe und PayPal."""

    def __init__(self):
        self.calls = []
        self.status = "open"
        self.fee = None
        self.amount = None
        self.reject = False
        self.captured = False

    def __call__(self, method, url, *, headers, body=None):
        parts = urllib.parse.urlsplit(url)
        assert parts.hostname in providers.HOSTS
        self.calls.append((method, parts.path, body))
        if self.reject:
            raise providers.ProviderError("Der Anbieter lehnt die Zugangsdaten ab.", status=401)
        if parts.hostname == "api.mollie.com":
            return self.mollie(method, parts.path, body)
        if parts.hostname == "api.stripe.com":
            return self.stripe(method, parts.path, body)
        return self.paypal(method, parts.path, body)

    def mollie(self, method, path, body):
        if path == "/v2/methods":
            return {"count": 2}
        if method == "POST":
            data = json.loads(body)
            self.amount = data["amount"]["value"]
            return {
                "id": "tr_test1",
                "mode": "test",
                "_links": {"checkout": {"href": "https://www.mollie.com/checkout/test1"}},
            }
        return {"id": "tr_test1", "status": self.status, "amount": {"value": self.amount}}

    def stripe(self, method, path, body):
        if path == "/v1/balance":
            return {"livemode": False}
        if method == "POST":
            form = dict(urllib.parse.parse_qsl(body.decode()))
            self.amount = int(form["line_items[0][price_data][unit_amount]"])
            return {"id": "cs_test_1", "url": "https://checkout.stripe.com/c/1", "livemode": False}
        data = {"id": "cs_test_1", "amount_total": self.amount, "status": "open"}
        if self.status == "paid":
            data["payment_status"] = "paid"
            data["status"] = "complete"
            data["payment_intent"] = {
                "latest_charge": {"balance_transaction": {"fee": self.fee}},
            }
        return data

    def paypal(self, method, path, body):
        if path == "/v1/oauth2/token":
            return {"access_token": "A21AA"}
        if method == "POST" and path == "/v2/checkout/orders":
            data = json.loads(body)
            self.amount = data["purchase_units"][0]["amount"]["value"]
            return {
                "id": "5O190127TN364715T",
                "links": [{"rel": "payer-action", "href": "https://www.paypal.com/checkoutnow?1"}],
            }
        if path.endswith("/capture"):
            self.captured = True
            return {
                "status": "COMPLETED",
                "purchase_units": [
                    {
                        "payments": {
                            "captures": [
                                {
                                    "status": "COMPLETED",
                                    "amount": {"value": self.amount},
                                    "seller_receivable_breakdown": {
                                        "paypal_fee": {"value": "1.20"}
                                    },
                                }
                            ]
                        }
                    }
                ],
            }
        return {"status": self.status, "purchase_units": [{"amount": {"value": self.amount}}]}


@pytest.fixture
def anbieter(monkeypatch):
    fake = Anbieter()
    monkeypatch.setattr(providers, "_request", fake)
    return fake


@pytest.fixture
def rechnung(club, c, base, members):
    run = start_run(c, base).json()
    assert c.post(f"{base}/runs/{run['id']}/finalize/").status_code == 200
    with tenant_context(club.pk):
        invoice = Invoice.objects.get(membership=members["erika"])
    return invoice


@pytest.fixture
def erika(club, c, api, members):
    c.post(f"/api/orgs/{club.pk}/members/{members['erika'].pk}/access/")
    access = PortalAccess.objects.get(membership=members["erika"])
    return api(access.user), access


def einrichten(c, base, setup, provider="mollie", credentials=None, **extra):
    resp = c.put(
        f"{base}/online-payment/",
        {
            "provider": provider,
            "credentials": credentials or {"api_key": SCHLUESSEL},
            "account": setup["bank"],
            **extra,
        },
        content_type=JSON,
    )
    assert resp.status_code == 200, resp.json()
    resp = c.put(f"{base}/online-payment/", {"active": True}, content_type=JSON)
    assert resp.status_code == 200, resp.json()
    return resp.json()


def test_einrichten_zeigt_schluessel_nie_wieder(c, base, setup, anbieter):
    leer = c.get(f"{base}/online-payment/").json()
    assert leer["provider"] == ""
    assert {p["id"] for p in leer["providers"]} == {"mollie", "stripe", "paypal"}
    data = einrichten(c, base, setup)
    assert data["check_ok"] is True
    assert data["live"] is False
    assert data["active"] is True
    assert data["stored"] == {"api_key": True}
    assert SCHLUESSEL not in json.dumps(c.get(f"{base}/online-payment/").json())
    assert data["hook_url"].endswith("/")
    # Leeres geheimes Feld behält den Schlüssel
    resp = c.put(
        f"{base}/online-payment/", {"credentials": {"api_key": ""}}, content_type=JSON
    ).json()
    assert resp["check_ok"] is True
    # In der Datenbank nur verschlüsselt
    with rls_bypass(), connection.cursor() as cur:
        cur.execute("SELECT credentials FROM onlinepay_providerconfig")
        assert SCHLUESSEL not in cur.fetchone()[0]


def test_falscher_schluessel_schaltet_aus(c, base, setup, anbieter):
    einrichten(c, base, setup)
    anbieter.reject = True
    data = c.post(f"{base}/online-payment/check/").json()
    assert data["check_ok"] is False
    assert data["active"] is False
    assert "lehnt" in data["check_message"]
    resp = c.put(f"{base}/online-payment/", {"active": True}, content_type=JSON)
    assert resp.status_code == 400


def test_schluessel_falscher_art(c, base, setup, anbieter):
    resp = c.put(
        f"{base}/online-payment/",
        {"provider": "mollie", "credentials": {"api_key": "abc"}, "account": setup["bank"]},
        content_type=JSON,
    ).json()
    assert resp["check_ok"] is False
    assert "live_" in resp["check_message"]
    assert anbieter.calls == []


def test_einschalten_braucht_konto(c, base, setup, anbieter):
    c.put(
        f"{base}/online-payment/",
        {"provider": "mollie", "credentials": {"api_key": SCHLUESSEL}},
        content_type=JSON,
    )
    resp = c.put(f"{base}/online-payment/", {"active": True}, content_type=JSON)
    assert resp.status_code == 400


def test_mollie_bezahlen_und_buchen(club, c, base, setup, anbieter, rechnung, erika):
    einrichten(c, base, setup)
    client, access = erika
    url = f"/api/portal/{access.pk}/invoices/{rechnung.pk}/pay/"
    info = client.get(url).json()
    assert info["available"] is True
    assert info["provider_label"] == "Mollie"
    assert info["test_mode"] is True
    assert info["amount"] == "60.00"
    start = client.post(url)
    assert start.status_code == 201, start.json()
    assert start.json()["url"] == "https://www.mollie.com/checkout/test1"
    assert anbieter.amount == "60.00"
    # Noch offen: nichts gebucht
    offen = client.post(url + "check/").json()
    assert offen["status"] == "open"
    anbieter.status = "paid"
    fertig = client.post(url + "check/").json()
    assert fertig["status"] == "paid"
    assert fertig["invoice_status"] == "paid"
    assert fertig["available"] is False
    with tenant_context(club.pk):
        payment = Payment.objects.get(invoice=rechnung)
        assert payment.method == Payment.Method.ONLINE
        assert payment.booking.account_id == setup["bank"]
        assert payment.booking.amount == Decimal("60.00")
        op = OnlinePayment.objects.get()
        assert op.payment_id == payment.pk
        assert op.fee is None


def test_stripe_bucht_gebuehr(club, c, base, setup, anbieter, rechnung, erika):
    gebuehr = c.post(
        f"/api/orgs/{club.pk}/finance/categories/",
        {"name": "Kontoführung", "kind": "expense"},
        content_type=JSON,
    ).json()["id"]
    einrichten(
        c,
        base,
        setup,
        provider="stripe",
        credentials={"secret_key": "sk_test_51Hq"},
        fee_category=gebuehr,
    )
    client, access = erika
    url = f"/api/portal/{access.pk}/invoices/{rechnung.pk}/pay/"
    assert client.post(url).status_code == 201
    assert anbieter.amount == 6000
    anbieter.status = "paid"
    anbieter.fee = 115
    assert client.post(url + "check/").json()["invoice_status"] == "paid"
    with tenant_context(club.pk):
        op = OnlinePayment.objects.get()
        assert op.fee == Decimal("1.15")
        fee = Booking.objects.get(pk=op.fee_booking_id)
        assert fee.kind == Booking.Kind.EXPENSE
        assert fee.amount == Decimal("1.15")
        assert fee.category_id == gebuehr


def test_paypal_zieht_nach_freigabe_ein(club, c, base, setup, anbieter, rechnung, erika):
    einrichten(
        c,
        base,
        setup,
        provider="paypal",
        credentials={"client_id": "AbC", "client_secret": "geheim", "environment": "sandbox"},
    )
    client, access = erika
    url = f"/api/portal/{access.pk}/invoices/{rechnung.pk}/pay/"
    assert client.post(url).json()["url"].startswith("https://www.paypal.com/")
    anbieter.status = "APPROVED"
    data = client.post(url + "check/").json()
    assert anbieter.captured is True
    assert data["invoice_status"] == "paid"
    with tenant_context(club.pk):
        assert OnlinePayment.objects.get().fee == Decimal("1.20")


def test_anstoss_des_anbieters(club, c, base, setup, anbieter, rechnung, erika, client):
    einrichten(c, base, setup)
    api_client, access = erika
    api_client.post(f"/api/portal/{access.pk}/invoices/{rechnung.pk}/pay/")
    anbieter.status = "paid"
    with tenant_context(club.pk):
        token = ProviderConfig.objects.get().hook_token
    assert client.post("/api/public/pay/hook/falsch/", {"id": "tr_test1"}).status_code == 404
    assert client.post(f"/api/public/pay/hook/{token}/", {"id": "tr_x"}).status_code == 200
    with tenant_context(club.pk):
        rechnung.refresh_from_db()
        assert rechnung.status == Invoice.Status.PAID


def test_schon_bezahlt_ergibt_hinweis(club, c, base, setup, anbieter, rechnung, erika):
    einrichten(c, base, setup)
    client, access = erika
    url = f"/api/portal/{access.pk}/invoices/{rechnung.pk}/pay/"
    client.post(url)
    # Inzwischen bar bezahlt
    resp = c.post(
        f"{base}/invoices/{rechnung.pk}/payments/",
        {"date": "2025-03-01", "amount": "60.00", "method": "cash", "account": setup["cash"]},
        content_type=JSON,
        HTTP_IDEMPOTENCY_KEY=str(uuid.uuid4()),
    )
    assert resp.status_code in (200, 201), resp.json()
    anbieter.status = "paid"
    client.post(url + "check/")
    with tenant_context(club.pk):
        op = OnlinePayment.objects.get()
        assert op.status == OnlinePayment.Status.PAID
        assert op.payment_id is None
        assert "erstatten" in op.note
    rows = c.get(f"{base}/online-payment/payments/").json()["payments"]
    assert rows[0]["note"] == op.note


def test_fremde_rechnung_und_ohne_anbieter(
    club, c, base, setup, anbieter, rechnung, erika, members
):
    client, access = erika
    url = f"/api/portal/{access.pk}/invoices/{rechnung.pk}/pay/"
    assert client.get(url).json()["available"] is False
    assert client.post(url).status_code == 400
    einrichten(c, base, setup)
    with tenant_context(club.pk):
        fremd = Invoice.objects.get(membership=members["jung"])
    assert client.get(f"/api/portal/{access.pk}/invoices/{fremd.pk}/pay/").status_code == 404


def test_abgebrochen(club, c, base, setup, anbieter, rechnung, erika):
    einrichten(c, base, setup)
    client, access = erika
    url = f"/api/portal/{access.pk}/invoices/{rechnung.pk}/pay/"
    client.post(url)
    anbieter.status = "canceled"
    data = client.post(url + "check/").json()
    assert data["status"] == "cancelled"
    assert data["available"] is True
