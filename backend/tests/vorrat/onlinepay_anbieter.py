"""Nachgebaute Anbieter der Online-Bezahlung (Mollie, Stripe, PayPal), vorher in
test_online_bezahlung.py. Es geht keine Verbindung nach außen."""

import json
import urllib.parse

import pytest

from onlinepay import providers

JSON = "application/json"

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
        # Jede neue Zahlung bekommt eine eigene Kennung (tr_test1, tr_test2, …)
        self.created = 0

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
            self.created += 1
            return {
                "id": f"tr_test{self.created}",
                "mode": "test",
                "_links": {
                    "checkout": {"href": f"https://www.mollie.com/checkout/test{self.created}"}
                },
            }
        return {
            "id": path.rsplit("/", 1)[-1],
            "status": self.status,
            "amount": {"value": self.amount},
        }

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
