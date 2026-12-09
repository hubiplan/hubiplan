"""Zusatzfunktionen der Module unter Einstellungen › Module (Modulverzeichnis, M4).

Erfundene Daten."""

import pytest

from access.modules import EXTRAS, MODULE_BY_ID
from admission.models import ApplicationForm
from billing.models import BillingSettings
from expenses.models import ExpenseSettings
from feeproofs import services as feeproofs
from feeproofs.models import ProofSettings
from organizations.models import Organization

pytestmark = pytest.mark.django_db
JSON = "application/json"


def _extras(data):
    return {e["id"]: e["on"] for g in data["groups"] for m in g["modules"] for e in m["extras"]}


def test_verzeichnis_der_zusatzfunktionen():
    for extra in EXTRAS:
        assert extra.module in MODULE_BY_ID, extra.id
        if extra.store == "org":
            Organization._meta.get_field(extra.field)
        elif extra.store == "expenses":
            ExpenseSettings._meta.get_field(extra.field)
        elif extra.store == "admission":
            ApplicationForm._meta.get_field(extra.field)
        elif extra.store == "feeproofs":
            ProofSettings._meta.get_field(extra.field)
        else:
            BillingSettings._meta.get_field(extra.field)


def test_zusatzfunktionen_schalten(orgs, board_a, api):
    org = orgs["a"]
    org.enabled_modules = ["members", "finance", "tax", "billing"]
    org.released_modules = list(org.enabled_modules)
    org.save()
    c = api(board_a)
    base = f"/api/orgs/{org.pk}/modules/"
    state = _extras(c.get(base).json())
    assert state["cash_counts"] is False and state["sepa"] is False
    assert "contact_approval" not in state or state["contact_approval"] is False
    resp = c.patch(base, {"extras": {"cash_counts": True, "sepa": True, "reserves": True}}, JSON)
    assert resp.status_code == 200, resp.content
    state = _extras(resp.json())
    assert state["cash_counts"] and state["sepa"] and state["reserves"]
    org.refresh_from_db()
    assert org.cash_counts_enabled and org.reserves_enabled
    assert BillingSettings.objects.get(organization=org).sepa_enabled
    # Modul aus: Zusatzfunktion nicht schaltbar
    resp = c.patch(base, {"extras": {"photo_approval": True, "contact_approval": True}}, JSON)
    assert resp.status_code == 400
    resp = c.patch(base, {"extras": {"gibt_es_nicht": True}}, JSON)
    assert resp.status_code == 400
    resp = c.patch(base, {"extras": {"datev": "ja"}}, JSON)
    assert resp.status_code == 400


def test_alle_schalter_der_einheit_stehen_im_verzeichnis(orgs, board_a, api):
    """T7: Umsatzsteuer, Kündigung, Fahrtkosten, Vorschüsse und persönlicher Link sind
    Zusatzfunktionen; Einstellungen › Module zeigt und schaltet sie."""
    org = orgs["a"]
    org.enabled_modules = ["members", "portal", "finance", "billing", "expenses"]
    org.released_modules = list(org.enabled_modules)
    org.save()
    c = api(board_a)
    base = f"/api/orgs/{org.pk}/modules/"
    state = _extras(c.get(base).json())
    # Vorgaben ohne gespeicherte Einstellungen: Fahrtkosten an, Rest aus
    assert state["mileage"] is True
    assert not (state["advances"] or state["expense_links"] or state["vat"])
    assert state["member_cancellation"] is False
    resp = c.patch(
        base,
        {"extras": {"vat": True, "advances": True, "mileage": False, "member_cancellation": True}},
        JSON,
    )
    assert resp.status_code == 200, resp.content
    state = _extras(resp.json())
    assert state["vat"] and state["advances"] and state["member_cancellation"]
    assert state["mileage"] is False
    org.refresh_from_db()
    assert org.member_cancellation_enabled
    assert BillingSettings.objects.get(organization=org).vat_enabled
    cfg = ExpenseSettings.objects.get(organization=org)
    assert cfg.advances_enabled and not cfg.mileage_enabled


def test_vorschau_zaehlt_eintraege_beim_ausschalten(orgs, board_a, api):
    """T9: Vor dem Ausschalten zeigt die Vorschau, wie viele Einträge erhalten bleiben."""
    from events.models import Event

    org = orgs["a"]
    org.enabled_modules = ["members", "events", "todos"]
    org.released_modules = list(org.enabled_modules)
    org.save()
    Event.objects.create(
        organization=org,
        title="Probe",
        starts_at="2027-03-01T18:00:00Z",
        ends_at="2027-03-01T20:00:00Z",
    )
    Event.objects.create(
        organization=org,
        title="Fest",
        starts_at="2027-06-01T12:00:00Z",
        ends_at="2027-06-01T22:00:00Z",
    )
    c = api(board_a)
    resp = c.patch(
        f"/api/orgs/{org.pk}/modules/", {"enabled": ["members", "todos"], "dry_run": True}, JSON
    )
    assert resp.status_code == 200, resp.content
    data = resp.json()
    assert "events" in data["changes"]["off"]
    assert data["kept"]["events"] == 2
    org.refresh_from_db()
    assert "events" in org.enabled_modules


def test_aufnahmeantrag_und_beitragsnachweise_sind_zusatzfunktionen(orgs, board_a, api):
    """F7: Online-Aufnahmeantrag (Mitglieder) und Beitragsnachweise (Beiträge) erscheinen unter
    Einstellungen › Module; ohne Einstellungen gilt wie bisher: Antrag aus, Nachweise an."""
    org = orgs["a"]
    org.enabled_modules = ["members", "finance", "billing"]
    org.released_modules = list(org.enabled_modules)
    org.save()
    c = api(board_a)
    base = f"/api/orgs/{org.pk}/modules/"
    state = _extras(c.get(base).json())
    assert state["admission"] is False and state["fee_proofs"] is True
    assert feeproofs.module_on(org)
    resp = c.patch(base, {"extras": {"admission": True, "fee_proofs": False}}, JSON)
    assert resp.status_code == 200, resp.content
    state = _extras(resp.json())
    assert state["admission"] is True and state["fee_proofs"] is False
    assert ApplicationForm.objects.get(organization=org).enabled
    assert not ProofSettings.objects.get(organization=org).enabled
    org.refresh_from_db()
    assert not feeproofs.module_on(org)
