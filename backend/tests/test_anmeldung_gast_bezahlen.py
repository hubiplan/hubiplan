"""Online bezahlen ohne Mitgliederbereich: Gäste bezahlen die Rechnung ihrer öffentlichen
Anmeldung über den Link „Anmeldung ansehen“. Anbieter nachgebaut, Daten erfunden."""

import pytest
from django.core import mail
from django.test import Client

from billing.models import Invoice
from core.tenancy import rls_bypass
from onlinepay.models import OnlinePayment
from tests.vorrat.anmeldungen import JSON, fest, ok  # noqa: F401
from tests.vorrat.anmeldungen_oeffentlich import (
    _public,
    _send,
    leichte_aufgabe,  # noqa: F401
)
from tests.vorrat.m9_billing import base, c, club, setup, zug  # noqa: F401
from tests.vorrat.onlinepay_anbieter import anbieter  # noqa: F401
from tests.vorrat.onlinepay_anbieter import einrichten as anbieter_einrichten

pytestmark = pytest.mark.django_db


def _word(message, marker: str) -> str:
    for word in message.body.split():
        if marker in word:
            return word.rstrip("/").rsplit("/", 1)[-1]
    raise AssertionError(message.body)


def _angemeldet(c, fest, capture) -> tuple[str, dict, str]:
    """Öffentlich anmelden und bestätigen; Link-Kennung, Antwort und Bestätigungsmail."""
    data = _public(c, fest)
    key = data["offer"]["public_url"].rsplit("/", 1)[-1]
    mail.outbox.clear()
    with capture(execute=True):
        ok(_send(key), 201)
    token = _word(mail.outbox[-1], "/anmeldung/bestaetigen/")
    mail.outbox.clear()
    with capture(execute=True):
        done = ok(Client().post(f"/api/public/registration/confirm/{token}/"))
    sent = [m for m in mail.outbox if "Anmeldebestätigung" in m.subject]
    return _word(sent[0], "/meine-anmeldung/"), done, sent[0].body


def test_ohne_anbieter_kein_knopf(c, fest, django_capture_on_commit_callbacks):
    link, done, body = _angemeldet(c, fest, django_capture_on_commit_callbacks)
    mine = ok(Client().get(f"/api/public/registration/mine/{link}/"))
    assert mine["pay"] is None
    assert "online bezahlen" not in body
    invoice = done["registration"]["invoice"]["id"]
    resp = Client().post(f"/api/public/registration/mine/{link}/pay/", {"invoice": invoice}, JSON)
    assert resp.status_code == 400


def test_gast_bezahlt_online(c, base, setup, fest, anbieter, django_capture_on_commit_callbacks):
    anbieter_einrichten(c, base, setup)
    link, done, body = _angemeldet(c, fest, django_capture_on_commit_callbacks)
    assert "online bezahlen" in body
    invoice = done["registration"]["invoice"]["id"]
    mine = ok(Client().get(f"/api/public/registration/mine/{link}/"))
    pay = mine["pay"]
    assert pay["available"] is True and pay["invoice"] == invoice
    assert pay["amount"] == "80.00" and pay["provider_label"] == "Mollie"
    # Fremde Rechnung oder falscher Link: nein
    assert (
        Client()
        .post(f"/api/public/registration/mine/{link}/pay/", {"invoice": invoice + 999}, JSON)
        .status_code
        == 400
    )
    assert (
        Client()
        .post("/api/public/registration/mine/falsch/pay/", {"invoice": invoice}, JSON)
        .status_code
        == 404
    )
    start = Client().post(f"/api/public/registration/mine/{link}/pay/", {"invoice": invoice}, JSON)
    assert start.status_code == 201, start.json()
    assert start.json()["url"].startswith("https://www.mollie.com/checkout/")
    assert anbieter.amount == "80.00"
    with rls_bypass():
        op = OnlinePayment.objects.get()
        assert op.invoice_id == invoice and op.created_by is None
    # Rückkehr: noch offen, dann bezahlt
    check = ok(
        Client().post(
            f"/api/public/registration/mine/{link}/pay/check/", {"invoice": invoice}, JSON
        )
    )
    assert check["status"] == "open"
    assert check["pay"]["open"] is True
    anbieter.status = "paid"
    with django_capture_on_commit_callbacks(execute=True):
        check = ok(
            Client().post(
                f"/api/public/registration/mine/{link}/pay/check/", {"invoice": invoice}, JSON
            )
        )
    assert check["status"] == "paid"
    assert check["outstanding"] == "0.00"
    assert check["pay"] is None
    with rls_bypass():
        assert Invoice.objects.get(pk=invoice).status == Invoice.Status.PAID
