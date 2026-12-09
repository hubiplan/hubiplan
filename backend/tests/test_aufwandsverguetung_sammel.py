"""Aufwandsvergütungen als Sammelauszahlung (docs/auslagen.md): anlegen, freigeben, auszahlen,
Freibetrag zählen."""

import datetime
from decimal import Decimal

import pytest
from django.utils import timezone

from core.tenancy import tenant_context
from expenses.models import ExpenseClaim
from finance import allowances
from finance.models import Booking
from tests.vorrat.auslagen import (
    key,
    ok,
    s,  # noqa: F401
)

from .factories import make_member

pytestmark = pytest.mark.django_db
JSON = "application/json"


def _people(s):
    with tenant_context(s["org"].pk):
        return [
            make_member(s["org"], "Tina", "Trainer", email="tina@example.org"),
            make_member(s["org"], "Udo", "Übungsleiter", email="udo@example.org"),
        ]


def _anlegen(s, rows, client="kasse", **extra):
    data = {
        "allowance": "trainer",
        "category": s["cat"].pk,
        "purpose": "Übungsleitervergütung erstes Halbjahr",
        "rows": rows,
        **extra,
    }
    return s[client].post(s["url"] + "allowances/", data, content_type=JSON, **key())


def test_sammel_anlegen_freigeben_auszahlen_zaehlt_freibetrag(s):
    tina, udo = _people(s)
    result = ok(
        _anlegen(
            s,
            [
                {"membership": tina.pk, "amount": "450.00"},
                {"membership": udo.pk, "amount": "120.50"},
            ],
        ),
        201,
    )
    assert [c["name"] for c in result["claims"]] == ["Trainer, Tina", "Übungsleiter, Udo"]
    assert all(c["status"] == "submitted" for c in result["claims"])
    # ohne SEPA-Mandat bar
    assert all(c["payout"] == "cash" for c in result["claims"])
    first = result["claims"][0]
    url = f"{s['url']}{first['id']}/"
    claim = ok(s["kasse"].get(url))
    assert claim["kind"] == "allowance"
    assert claim["allowance"] == "trainer"
    # Wer anlegt, gibt nicht selbst frei
    r = s["kasse"].post(url + "approve/", {}, content_type=JSON)
    assert r.status_code == 400
    ok(s["zweite"].post(url + "approve/", {}, content_type=JSON))
    paid = ok(s["kasse"].post(url + "pay/", {"account": s["bank"].pk}, content_type=JSON, **key()))
    assert paid["status"] == "paid"
    with tenant_context(s["org"].pk):
        booking = ExpenseClaim.objects.get(pk=first["id"]).booking
        assert booking.allowance == Booking.Allowance.TRAINER
        assert booking.text.startswith("Aufwandsvergütung")
        report = allowances.report(s["org"], timezone.localdate().year)
    person = next(p for p in report["people"] if p["membership"] == tina.pk)
    assert person["kinds"][0]["total"] == Decimal("450.00")


def test_hinweis_ueber_freibetrag(s):
    tina, _ = _people(s)
    limit = allowances.limits(timezone.localdate().year)["trainer"]
    result = ok(_anlegen(s, [{"membership": tina.pk, "amount": str(limit + 1)}]), 201)
    assert "mehr als der Freibetrag" in result["claims"][0]["hint"]


def test_fehler_und_rechte(s):
    tina, _ = _people(s)
    # doppelte Person, Betrag 0, falsche Art
    r = _anlegen(
        s, [{"membership": tina.pk, "amount": "5"}, {"membership": tina.pk, "amount": "5"}]
    )
    assert r.status_code == 400 and "rows" in r.json()
    r = _anlegen(s, [{"membership": tina.pk, "amount": "0"}])
    assert r.status_code == 400
    r = _anlegen(s, [{"membership": tina.pk, "amount": "5"}], allowance="sonst")
    assert r.status_code == 400 and "allowance" in r.json()
    # Mitglied ohne Auslagenrechte
    r = _anlegen(s, [{"membership": tina.pk, "amount": "5"}], client="anna")
    assert r.status_code in (403, 404)
    with tenant_context(s["org"].pk):
        assert not ExpenseClaim.objects.filter(kind=ExpenseClaim.Kind.ALLOWANCE).exists()


def test_art_nicht_ueber_formular(s):
    data = {
        "kind": "allowance",
        "purpose": "Versuch",
        "purchase_date": (timezone.localdate() - datetime.timedelta(days=1)).isoformat(),
        "lines": '[{"amount": "5"}]',
    }
    r = s["anna"].post(s["portal"], data, **key())
    assert r.status_code == 400
    assert "kind" in r.json()
