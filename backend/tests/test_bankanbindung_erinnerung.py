"""Bankanbindung (FT4): Erinnerung unter „Zu erledigen“, wenn länger nicht abgerufen wurde,
mit Hinweis auf eine fällige Freigabe (TAN), und Hinweis auf eine abgelehnte Anmeldung.

Die Bank ist der nachgebaute FinTS-Server aus ``tests/fints_server.py``.
"""

import datetime

import pytest
from django.core.cache import cache
from django.utils import timezone

from audit.models import AuditEntry
from core.tenancy import tenant_context
from finance.models import Account, BankAccess
from tests.vorrat.m9_billing import JSON, base, c, club, setup, zug  # noqa: F401

from . import fints_server

pytestmark = pytest.mark.django_db

PIN = "Zq7Wal82x"
IBAN = fints_server.IBAN


@pytest.fixture(autouse=True)
def _bankweg(settings):
    settings.FINTS_ENABLED = True
    settings.FINTS_PRODUCT_ID = "TESTPRODUKT0000000000"
    settings.FINTS_ALLOW_INTERNAL = True
    cache.clear()


@pytest.fixture
def bank():
    stops = []

    def _start(**options):
        url, state, stop = fints_server.start({"pin": PIN, **options})
        stops.append(stop)
        return url

    yield _start
    for stop in stops:
        stop()


@pytest.fixture
def fin(club):
    return f"/api/orgs/{club.pk}/finance"


@pytest.fixture
def konto(club, setup):
    with tenant_context(club.pk):
        Account.objects.filter(pk=setup["bank"]).update(iban=IBAN)
        club.bank_access_enabled = True
        club.save(update_fields=["bank_access_enabled"])
    return setup["bank"]


def eingerichtet(c, fin, url):
    resp = c.post(
        f"{fin}/bank-access/",
        {"name": "Testbank", "bank_code": "12345678", "url": url, "login": "test1"},
        content_type=JSON,
    )
    assert resp.status_code == 201, resp.json()
    access = resp.json()["id"]
    resp = c.post(f"{fin}/bank-access/{access}/setup/", {"pin": PIN}, content_type=JSON)
    assert resp.json()["status"] == "done", resp.json()
    return access


def abrufen(c, fin, access):
    resp = c.post(f"{fin}/bank-access/{access}/fetch/", {"pin": PIN}, content_type=JSON)
    assert resp.status_code == 200, resp.json()
    data = resp.json()
    if data["status"] == "tan":
        resp = c.post(
            f"{fin}/bank-tasks/{data['task']}/continue/",
            {"pin": PIN, "tan": fints_server.TAN},
            content_type=JSON,
        )
        data = resp.json()
    assert data["status"] == "done", data
    return data


def aufgaben(c, club):
    rows = c.get(f"/api/orgs/{club.pk}/open-tasks/").json()["items"]
    return [r for r in rows if r["kind"].startswith("bank_")]


def stand(club, access, *, abgerufen_vor=None, freigabe_vor=None, erinnern=7):
    today = timezone.localdate()
    with tenant_context(club.pk):
        obj = BankAccess.objects.get(pk=access)
        obj.remind_days = erinnern
        obj.tan_at = (
            timezone.now() - datetime.timedelta(days=freigabe_vor)
            if freigabe_vor is not None
            else None
        )
        obj.save()
        if abgerufen_vor is not None:
            Account.objects.filter(bank_access=obj).update(
                bank_fetched_until=today - datetime.timedelta(days=abgerufen_vor)
            )


def test_freigabe_wird_vermerkt(c, fin, konto, bank, club):
    access = eingerichtet(c, fin, bank())
    abrufen(c, fin, access)
    with tenant_context(club.pk):
        assert BankAccess.objects.get(pk=access).tan_at is None  # ohne TAN durchgegangen
    access = eingerichtet(c, fin, bank(tan=True))
    abrufen(c, fin, access)
    with tenant_context(club.pk):
        tan_at = BankAccess.objects.get(pk=access).tan_at
    assert tan_at and timezone.now() - tan_at < datetime.timedelta(minutes=5)
    data = c.get(f"{fin}/bank-access/").json()["accesses"]
    assert {a["id"]: bool(a["tan_at"]) for a in data}[access] is True


def test_ohne_erinnerung_keine_aufgabe(c, fin, konto, bank, club):
    access = eingerichtet(c, fin, bank())
    stand(club, access, abgerufen_vor=40, erinnern=0)
    assert aufgaben(c, club) == []


def test_erinnerung_nach_eingestellten_tagen(c, fin, konto, bank, club):
    access = eingerichtet(c, fin, bank())
    stand(club, access, abgerufen_vor=6, freigabe_vor=10)
    assert aufgaben(c, club) == []
    stand(club, access, abgerufen_vor=7, freigabe_vor=10)
    (item,) = aufgaben(c, club)
    assert item["kind"] == "bank_fetch_due" and "Testbank" in item["title"]
    assert item["link"] == "/finanzen/kontoauszuege"
    assert "TAN" not in item["detail"]
    # Die letzte Freigabe ist bald 90 Tage her: Die Bank will beim Abruf wohl eine neue
    stand(club, access, abgerufen_vor=7, freigabe_vor=85)
    (item,) = aufgaben(c, club)
    assert "TAN" in item["detail"]


def test_noch_nie_abgerufen(c, fin, konto, bank, club):
    access = eingerichtet(c, fin, bank())
    with tenant_context(club.pk):
        BankAccess.objects.filter(pk=access).update(
            last_success=timezone.now() - datetime.timedelta(days=30)
        )
    stand(club, access, freigabe_vor=1)
    (item,) = aufgaben(c, club)
    assert item["kind"] == "bank_fetch_due"


def test_abgelehnte_anmeldung(c, fin, konto, bank, club):
    access = eingerichtet(c, fin, bank())
    stand(club, access, erinnern=0)
    with tenant_context(club.pk):
        BankAccess.objects.filter(pk=access).update(failures=1)
    (item,) = aufgaben(c, club)
    assert item["kind"] == "bank_login_refused" and item["highlight"] is True


def test_erinnerung_einstellen(c, fin, konto, bank, club):
    access = eingerichtet(c, fin, bank())
    resp = c.patch(f"{fin}/bank-access/{access}/", {"remind_days": 14}, content_type=JSON)
    assert resp.status_code == 200, resp.json()
    assert resp.json()["remind_days"] == 14 and resp.json()["ready"] is True
    with tenant_context(club.pk):
        changes = [
            e.changes
            for e in AuditEntry.objects.filter(organization=club, object_type="bankaccess")
        ]
    assert {"Erinnern nach Tagen ohne Abruf": [0, 14]} in changes
    resp = c.patch(f"{fin}/bank-access/{access}/", {"remind_days": 400}, content_type=JSON)
    assert resp.status_code == 400
