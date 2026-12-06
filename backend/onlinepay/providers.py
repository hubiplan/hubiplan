"""Bausteine der Anbieter für Online-Bezahlung.

Jeder Baustein kennt seine Zugangsfelder, prüft die Zugangsdaten, legt einen Bezahlvorgang
an und fragt dessen Stand ab. Rückmeldungen der Anbieter (Webhooks) liefern nur den Anstoß;
der Stand kommt immer aus einer eigenen Abfrage beim Anbieter.

Verbindungen gehen nur an die festen Adressen der Anbieter (``HOSTS``). Fehlermeldungen
enthalten nie Zugangsdaten.

Ein weiterer Anbieter ist eine Unterklasse von ``Gateway`` plus Eintrag in ``PROVIDERS`` und in
``models.Provider``.
"""

from __future__ import annotations

import base64
import json
import urllib.error
import urllib.parse
import urllib.request
from dataclasses import dataclass, field
from decimal import ROUND_HALF_UP, Decimal
from typing import ClassVar

from django.utils.translation import gettext, gettext_noop

TIMEOUT = 15
CENT = Decimal("0.01")

HOSTS = {
    "api.mollie.com",
    "api.stripe.com",
    "api-m.paypal.com",
    "api-m.sandbox.paypal.com",
}


class ProviderError(Exception):
    """Fehler beim Anbieter; ``message`` ist für die Oberfläche bestimmt."""

    def __init__(self, message: str, *, status: int = 0):
        super().__init__(message)
        self.message = message
        self.status = status


@dataclass(frozen=True)
class CredField:
    name: str
    label: str
    secret: bool = True
    choices: tuple[tuple[str, str], ...] = ()
    hint: str = ""


@dataclass
class Checkout:
    external_id: str
    url: str
    live: bool


@dataclass
class State:
    """Stand beim Anbieter: ``open``, ``paid``, ``failed``, ``cancelled`` oder ``expired``."""

    status: str
    amount: Decimal | None = None
    fee: Decimal | None = None
    extra: dict = field(default_factory=dict)


@dataclass
class CheckResult:
    live: bool
    message: str


def money(value) -> Decimal:
    return Decimal(str(value)).quantize(CENT, rounding=ROUND_HALF_UP)


def _request(method: str, url: str, *, headers: dict, body: bytes | None = None) -> dict:
    host = urllib.parse.urlsplit(url).hostname or ""
    if urllib.parse.urlsplit(url).scheme != "https" or host not in HOSTS:
        raise ProviderError(gettext("Unbekannte Adresse des Anbieters."))
    req = urllib.request.Request(url, data=body, method=method, headers=headers)  # noqa: S310
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:  # noqa: S310 - feste Hosts
            raw = resp.read()
    except urllib.error.HTTPError as err:
        status = err.code
        try:
            detail = json.loads(err.read() or b"{}")
        except ValueError:
            detail = {}
        if status in (401, 403):
            raise ProviderError(
                gettext("Der Anbieter lehnt die Zugangsdaten ab."), status=status
            ) from None
        text = _detail_text(detail)
        raise ProviderError(
            gettext("Der Anbieter meldet einen Fehler ({status}).").format(status=status)
            + (f" {text}" if text else ""),
            status=status,
        ) from None
    except (urllib.error.URLError, TimeoutError, OSError):
        raise ProviderError(gettext("Der Anbieter ist gerade nicht erreichbar.")) from None
    try:
        return json.loads(raw or b"{}")
    except ValueError:
        raise ProviderError(gettext("Unerwartete Antwort des Anbieters.")) from None


def _detail_text(detail) -> str:
    """Fehlertext des Anbieters, gekürzt (Mollie ``detail``, Stripe ``error.message``,
    PayPal ``message``)."""
    if not isinstance(detail, dict):
        return ""
    text = detail.get("detail") or detail.get("message") or ""
    if not text and isinstance(detail.get("error"), dict):
        text = detail["error"].get("message", "")
    return str(text)[:200]


class Gateway:
    id: ClassVar[str] = ""
    label: ClassVar[str] = ""
    fields: ClassVar[tuple[CredField, ...]] = ()
    # Liefert der Anbieter die Gebühr mit dem Stand der Zahlung?
    fee_known: ClassVar[bool] = False

    def __init__(self, creds: dict):
        self.creds = creds

    def missing(self) -> list[str]:
        return [f.name for f in self.fields if not (self.creds.get(f.name) or "").strip()]

    def check(self) -> CheckResult:
        raise NotImplementedError

    def create(
        self, *, amount: Decimal, description: str, reference: str, return_url: str, hook_url: str
    ) -> Checkout:
        raise NotImplementedError

    def state(self, external_id: str) -> State:
        raise NotImplementedError


class Mollie(Gateway):
    id = "mollie"
    label = "Mollie"
    fields = (
        CredField(
            "api_key",
            gettext_noop("API-Schlüssel"),
            hint=gettext_noop(
                "Beginnt mit live_ oder test_ (Mollie › Entwickler › API-Schlüssel)."
            ),
        ),
    )
    URL = "https://api.mollie.com/v2/"
    STATUS = {
        "open": "open",
        "pending": "open",
        "authorized": "open",
        "paid": "paid",
        "canceled": "cancelled",
        "expired": "expired",
        "failed": "failed",
    }

    def _call(self, method: str, path: str, body: dict | None = None) -> dict:
        headers = {"Authorization": f"Bearer {self.creds.get('api_key', '').strip()}"}
        data = None
        if body is not None:
            headers["Content-Type"] = "application/json"
            data = json.dumps(body).encode()
        return _request(method, self.URL + path, headers=headers, body=data)

    def check(self) -> CheckResult:
        key = self.creds.get("api_key", "").strip()
        if not key.startswith(("live_", "test_")):
            raise ProviderError(gettext("Der API-Schlüssel beginnt mit live_ oder test_."))
        self._call("GET", "methods")
        live = key.startswith("live_")
        return CheckResult(live, gettext("Verbindung zu Mollie steht."))

    def create(self, *, amount, description, reference, return_url, hook_url) -> Checkout:
        body = {
            "amount": {"currency": "EUR", "value": f"{amount:.2f}"},
            "description": description[:255],
            "redirectUrl": return_url,
            "metadata": {"reference": reference},
        }
        if hook_url.startswith("https://"):
            body["webhookUrl"] = hook_url
        data = self._call("POST", "payments", body)
        url = ((data.get("_links") or {}).get("checkout") or {}).get("href", "")
        if not data.get("id") or not url:
            raise ProviderError(gettext("Unerwartete Antwort des Anbieters."))
        return Checkout(data["id"], url, data.get("mode") == "live")

    def state(self, external_id: str) -> State:
        data = self._call("GET", "payments/" + urllib.parse.quote(external_id, safe=""))
        amount = (data.get("amount") or {}).get("value")
        return State(
            self.STATUS.get(data.get("status", ""), "open"),
            amount=money(amount) if amount else None,
        )


class Stripe(Gateway):
    id = "stripe"
    label = "Stripe"
    fields = (
        CredField(
            "secret_key",
            gettext_noop("Geheimer Schlüssel"),
            hint=gettext_noop(
                "Beginnt mit sk_live_, sk_test_ oder rk_ (Stripe › Entwickler › API-Schlüssel)."
            ),
        ),
    )
    fee_known = True
    URL = "https://api.stripe.com/v1/"

    def _call(self, method: str, path: str, form: list[tuple[str, str]] | None = None) -> dict:
        headers = {"Authorization": f"Bearer {self.creds.get('secret_key', '').strip()}"}
        data = None
        if form is not None:
            headers["Content-Type"] = "application/x-www-form-urlencoded"
            data = urllib.parse.urlencode(form).encode()
        return _request(method, self.URL + path, headers=headers, body=data)

    def check(self) -> CheckResult:
        key = self.creds.get("secret_key", "").strip()
        if not key.startswith(("sk_live_", "sk_test_", "rk_live_", "rk_test_")):
            raise ProviderError(
                gettext("Der geheime Schlüssel beginnt mit sk_live_, sk_test_ oder rk_.")
            )
        data = self._call("GET", "balance")
        return CheckResult(bool(data.get("livemode")), gettext("Verbindung zu Stripe steht."))

    def create(self, *, amount, description, reference, return_url, hook_url) -> Checkout:
        cents = int((amount * 100).to_integral_value())
        sep = "&" if "?" in return_url else "?"
        form = [
            ("mode", "payment"),
            ("success_url", return_url),
            ("cancel_url", f"{return_url}{sep}abgebrochen=1"),
            ("client_reference_id", reference[:200]),
            ("metadata[reference]", reference[:200]),
            ("line_items[0][quantity]", "1"),
            ("line_items[0][price_data][currency]", "eur"),
            ("line_items[0][price_data][unit_amount]", str(cents)),
            ("line_items[0][price_data][product_data][name]", description[:250]),
            ("payment_intent_data[description]", description[:250]),
        ]
        data = self._call("POST", "checkout/sessions", form)
        if not data.get("id") or not data.get("url"):
            raise ProviderError(gettext("Unerwartete Antwort des Anbieters."))
        return Checkout(data["id"], data["url"], bool(data.get("livemode")))

    def state(self, external_id: str) -> State:
        path = (
            "checkout/sessions/"
            + urllib.parse.quote(external_id, safe="")
            + "?expand[]=payment_intent.latest_charge.balance_transaction"
        )
        data = self._call("GET", path)
        total = data.get("amount_total")
        amount = money(Decimal(total) / 100) if total is not None else None
        if data.get("payment_status") == "paid":
            fee = None
            intent = data.get("payment_intent")
            if isinstance(intent, dict):
                charge = intent.get("latest_charge")
                tx = charge.get("balance_transaction") if isinstance(charge, dict) else None
                if isinstance(tx, dict) and tx.get("fee") is not None:
                    fee = money(Decimal(tx["fee"]) / 100)
            return State("paid", amount=amount, fee=fee)
        if data.get("status") == "expired":
            return State("expired", amount=amount)
        return State("open", amount=amount)


class PayPal(Gateway):
    id = "paypal"
    label = "PayPal"
    fields = (
        CredField(
            "client_id",
            gettext_noop("Client-ID"),
            secret=False,
            hint=gettext_noop("PayPal Developer › Apps & Credentials › eigene App."),
        ),
        CredField("client_secret", gettext_noop("Secret")),
        CredField(
            "environment",
            gettext_noop("Umgebung"),
            secret=False,
            choices=(("live", gettext_noop("Echtbetrieb")), ("sandbox", gettext_noop("Sandbox"))),
        ),
    )
    fee_known = True

    @property
    def url(self) -> str:
        if self.creds.get("environment") == "sandbox":
            return "https://api-m.sandbox.paypal.com/"
        return "https://api-m.paypal.com/"

    @property
    def live(self) -> bool:
        return self.creds.get("environment") != "sandbox"

    def _token(self) -> str:
        client = self.creds.get("client_id", "").strip()
        pair = f"{client}:{self.creds.get('client_secret', '').strip()}"
        data = _request(
            "POST",
            self.url + "v1/oauth2/token",
            headers={
                "Authorization": "Basic " + base64.b64encode(pair.encode()).decode(),
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body=b"grant_type=client_credentials",
        )
        token = data.get("access_token")
        if not token:
            raise ProviderError(gettext("Der Anbieter lehnt die Zugangsdaten ab."))
        return token

    def _call(self, method: str, path: str, body: dict | None = None, token: str = "") -> dict:
        headers = {
            "Authorization": f"Bearer {token or self._token()}",
            "Content-Type": "application/json",
        }
        data = json.dumps(body).encode() if body is not None else None
        return _request(method, self.url + path, headers=headers, body=data)

    def check(self) -> CheckResult:
        self._token()
        return CheckResult(self.live, gettext("Verbindung zu PayPal steht."))

    def create(self, *, amount, description, reference, return_url, hook_url) -> Checkout:
        sep = "&" if "?" in return_url else "?"
        body = {
            "intent": "CAPTURE",
            "purchase_units": [
                {
                    "reference_id": reference[:250],
                    "custom_id": reference[:120],
                    "description": description[:120],
                    "amount": {"currency_code": "EUR", "value": f"{amount:.2f}"},
                }
            ],
            "payment_source": {
                "paypal": {
                    "experience_context": {
                        "user_action": "PAY_NOW",
                        "shipping_preference": "NO_SHIPPING",
                        "return_url": return_url,
                        "cancel_url": f"{return_url}{sep}abgebrochen=1",
                    }
                }
            },
        }
        data = self._call("POST", "v2/checkout/orders", body)
        url = next(
            (
                link.get("href", "")
                for link in data.get("links") or []
                if link.get("rel") in ("payer-action", "approve")
            ),
            "",
        )
        if not data.get("id") or not url:
            raise ProviderError(gettext("Unerwartete Antwort des Anbieters."))
        return Checkout(data["id"], url, self.live)

    def state(self, external_id: str) -> State:
        token = self._token()
        path = "v2/checkout/orders/" + urllib.parse.quote(external_id, safe="")
        data = self._call("GET", path, token=token)
        if data.get("status") == "APPROVED":
            # Freigegeben, aber noch nicht eingezogen: jetzt einziehen
            data = self._call("POST", path + "/capture", {}, token=token)
        status = data.get("status", "")
        unit = (data.get("purchase_units") or [{}])[0]
        captures = ((unit.get("payments") or {}).get("captures")) or []
        capture = captures[0] if captures else {}
        value = (capture.get("amount") or unit.get("amount") or {}).get("value")
        amount = money(value) if value else None
        if status == "COMPLETED" and capture.get("status") == "COMPLETED":
            breakdown = capture.get("seller_receivable_breakdown") or {}
            fee_value = (breakdown.get("paypal_fee") or {}).get("value")
            return State("paid", amount=amount, fee=money(fee_value) if fee_value else None)
        if status == "VOIDED" or capture.get("status") in ("DECLINED", "FAILED"):
            return State("failed", amount=amount)
        return State("open", amount=amount)


PROVIDERS: dict[str, type[Gateway]] = {p.id: p for p in (Mollie, Stripe, PayPal)}


def get(provider: str, creds: dict) -> Gateway:
    try:
        return PROVIDERS[provider](creds)
    except KeyError:
        raise ProviderError(gettext("Unbekannter Anbieter.")) from None


def catalog() -> list[dict]:
    """Anbieter mit ihren Zugangsfeldern für die Oberfläche."""
    return [
        {
            "id": p.id,
            "label": p.label,
            "fee_known": p.fee_known,
            "fields": [
                {
                    "name": f.name,
                    "label": gettext(f.label),
                    "secret": f.secret,
                    "hint": gettext(f.hint) if f.hint else "",
                    "choices": [{"value": v, "label": gettext(lab)} for v, lab in f.choices],
                }
                for f in p.fields
            ],
        }
        for p in PROVIDERS.values()
    ]
