"""Bankanbindung FT3: Sammelüberweisung der Auslagen direkt bei der Bank einreichen (FinTS).

Die Bank ist der nachgebaute FinTS-Server aus ``tests/fints_server.py``. Vor der Freigabe prüft
sie jeden Empfänger (Empfängerüberprüfung); das Ergebnis bestätigt der Nutzer, dann folgt die
TAN. Erfundene Personen und Konten.
"""

import datetime

import pytest
from django.core.cache import cache
from django.utils import timezone

from core.tenancy import tenant_context
from expenses.models import ExpenseClaim, TransferRun
from finance import payee_check
from finance.models import Account, BankAccess, BankTask
from tests.vorrat.auslagen import IBAN, einreichen, key, ok, s  # noqa: F401

from . import fints_server
from .factories import give_role, make_user

pytestmark = pytest.mark.django_db
JSON = "application/json"
PIN = "Kx4Ruv9Qp"  # kommt in keiner IBAN und keiner Kennung vor
TAN = fints_server.TAN


@pytest.fixture(autouse=True)
def _bankweg(settings, monkeypatch):
    settings.FINTS_ENABLED = True
    settings.FINTS_PRODUCT_ID = "TESTPRODUKT0000000000"
    settings.FINTS_ALLOW_INTERNAL = True
    monkeypatch.setattr(payee_check.time, "sleep", lambda _s: None)
    cache.clear()


@pytest.fixture
def bank():
    stops = []

    def _start(**options):
        url, state, stop = fints_server.start({"pin": PIN, **options})
        stops.append(stop)
        return url, state

    yield _start
    for stop in stops:
        stop()


def fin(s):
    return f"/api/orgs/{s['org'].pk}/finance"


def zugang(s, url) -> int:
    """Bankzugang für das Girokonto, eingerichtet."""
    with tenant_context(s["org"].pk):
        s["org"].bank_access_enabled = True
        s["org"].save(update_fields=["bank_access_enabled"])
    resp = s["kasse"].post(
        f"{fin(s)}/bank-access/",
        {"name": "Testbank", "bank_code": "12345678", "url": url, "login": "test1"},
        content_type=JSON,
    )
    assert resp.status_code == 201, resp.json()
    access = resp.json()["id"]
    resp = s["kasse"].post(f"{fin(s)}/bank-access/{access}/setup/", {"pin": PIN}, content_type=JSON)
    assert resp.json()["status"] == "done", resp.json()
    with tenant_context(s["org"].pk):
        Account.objects.filter(pk=s["bank"].pk).update(bank_access_id=access)
    return access


def lauf(s, client=None) -> dict:
    """Eine freigegebene Auslage als Sammelüberweisung; Auftraggeberkonto der Testbank."""
    claim = einreichen(s)
    url = f"{s['url']}{claim['id']}/"
    ok(
        s["kasse"].patch(
            url, {"categories": {str(claim["lines"][0]["id"]): s["cat"].pk}}, content_type=JSON
        )
    )
    ok(s["kasse"].post(url + "approve/", {}, content_type=JSON))
    run = ok(
        (client or s["kasse"]).post(
            s["url"] + "transfers/",
            {
                "bank_account": s["bank"].pk,
                "execution_date": timezone.localdate().isoformat(),
                "claims": [claim["id"]],
            },
            content_type=JSON,
            **key(),
        ),
        201,
    )
    with tenant_context(s["org"].pk):
        row = TransferRun.objects.get(pk=run["id"])
        row.debtor = {**row.debtor, "iban": fints_server.IBAN}
        row.save(update_fields=["debtor"])
    run["claim"] = claim["id"]
    return run


def einreichen_bank(s, run, client=None, **extra):
    return (client or s["kasse"]).post(
        f"{s['url']}transfers/{run['id']}/bank/", {"pin": PIN, **extra}, content_type=JSON
    )


def weiter(s, task, **data):
    return s["kasse"].post(
        f"{fin(s)}/bank-tasks/{task}/continue/", {"pin": PIN, **data}, content_type=JSON
    )


def bezahlt(s, claim) -> bool:
    with tenant_context(s["org"].pk):
        return ExpenseClaim.objects.get(pk=claim).status == ExpenseClaim.Status.PAID


def test_einreichen_mit_empfaengerpruefung_und_tan(s, bank):
    url, state = bank(vop={IBAN: "RVMC"})
    zugang(s, url)
    run = lauf(s)
    listing = ok(s["kasse"].get(s["url"] + "transfers/"))
    assert listing["runs"][0]["bank"] == {"connected": True, "obstacle": ""}

    first = einreichen_bank(s, run)
    assert first.status_code == 200, first.json()
    answer = first.json()
    assert answer["status"] == "tan" and answer["vop"]
    result = answer["vop"]["results"][0]
    assert result["status"] == "RVMC" and result["bank_name"] == "Erika Beispiel-Muster"
    assert result["name"] == "Anna Muster" and IBAN not in str(answer)
    assert answer["vop"]["notice"]
    task = answer["task"]

    # Ohne Bestätigung geht nichts weiter, der Vorgang bleibt offen
    refused = weiter(s, task)
    assert refused.status_code == 409 and refused.json()["code"] == "vop"
    assert state.get("transfers") is None
    assert not bezahlt(s, run["claim"])

    challenge = weiter(s, task, confirm_vop=True)
    assert challenge.json()["status"] == "tan" and not challenge.json()["vop"]
    done = weiter(s, task, tan=TAN)
    assert done.status_code == 200, done.json()
    assert done.json()["status"] == "done" and done.json()["kind"] == "order"
    assert done.json()["complete"] and done.json()["booked"]

    assert [t["vop_confirmed"] for t in state["transfers"]] == [True]
    assert IBAN in state["transfers"][0]["pain"]
    assert bezahlt(s, run["claim"])
    with tenant_context(s["org"].pk):
        row = TransferRun.objects.get(pk=run["id"])
        assert row.bank_submitted_at and row.exported_at
        assert row.bank_orders[0]["vop"] == [{"name": "Anna Muster", "status": "RVMC"}]
    # Danach weder Datei noch zweites Einreichen
    export = s["kasse"].post(
        f"{s['url']}transfers/{run['id']}/", {"action": "export"}, content_type=JSON
    )
    assert export.status_code == 400
    again = einreichen_bank(s, run)
    assert again.status_code == 409 and again.json()["code"] == "order"


def test_bank_ohne_pruefpflicht_direkt_zur_tan(s, bank):
    url, state = bank()
    zugang(s, url)
    run = lauf(s)
    first = einreichen_bank(s, run).json()
    assert first["status"] == "tan" and not first["vop"]
    done = weiter(s, first["task"], tan=TAN).json()
    assert done["status"] == "done"
    assert [t["vop_confirmed"] for t in state["transfers"]] == [False]


def test_pruefung_noch_offen_bricht_ohne_auftrag_ab(s, bank):
    url, state = bank(vop={}, vop_pending=9)
    zugang(s, url)
    run = lauf(s)
    resp = einreichen_bank(s, run)
    assert resp.status_code == 409 and resp.json()["code"] == "vop"
    assert not state.get("transfers")
    assert not bezahlt(s, run["claim"])


def test_abbrechen_nach_pruefung(s, bank):
    url, state = bank(vop={IBAN: "RVNM"})
    zugang(s, url)
    run = lauf(s)
    first = einreichen_bank(s, run).json()
    assert first["vop"]["results"][0]["status"] == "RVNM"
    resp = s["kasse"].post(f"{fin(s)}/bank-tasks/{first['task']}/cancel/")
    assert resp.status_code == 204
    assert not state.get("transfers")
    with tenant_context(s["org"].pk):
        assert BankTask.objects.get(pk=first["task"]).status == BankTask.Status.FAILED
        assert not TransferRun.objects.get(pk=run["id"]).bank_orders
    # Der Lauf lässt sich danach aufheben
    ok(
        s["kasse"].post(
            f"{s['url']}transfers/{run['id']}/", {"action": "cancel"}, content_type=JSON
        )
    )


def test_heruntergeladene_datei_braucht_bestaetigung(s, bank):
    url, _state = bank()
    zugang(s, url)
    run = lauf(s)
    export = s["kasse"].post(
        f"{s['url']}transfers/{run['id']}/", {"action": "export"}, content_type=JSON
    )
    assert export.status_code == 200
    resp = einreichen_bank(s, run)
    assert resp.status_code == 409 and resp.json()["code"] == "downloaded"
    first = einreichen_bank(s, run, confirm_download=True).json()
    done = weiter(s, first["task"], tan=TAN).json()
    # Schon beim Herunterladen gebucht: kein zweites Mal
    assert done["status"] == "done" and done["booked"]
    assert bezahlt(s, run["claim"])


def test_echtzeitueberweisung(s, bank):
    """Echtzeit: eigener Auftrag (HKIPM), Kennzeichen INST in der Datei, Ausführung heute."""
    url, state = bank(vop={IBAN: "RCVC"}, instant=True)
    zugang(s, url)
    run = lauf(s)
    with tenant_context(s["org"].pk):
        TransferRun.objects.filter(pk=run["id"]).update(
            execution_date=timezone.localdate() + datetime.timedelta(days=3)
        )
    first = einreichen_bank(s, run, instant=True).json()
    assert first["status"] == "tan" and first["vop"]
    weiter(s, first["task"], confirm_vop=True)
    done = weiter(s, first["task"], tan=TAN).json()
    assert done["status"] == "done" and done["booked"]
    transfer = state["transfers"][0]
    assert transfer["instant"] and transfer["vop_confirmed"]
    assert "<LclInstrm>" in transfer["pain"] and "<Cd>INST</Cd>" in transfer["pain"]
    assert f"<Dt>{timezone.localdate().isoformat()}</Dt>" in transfer["pain"]
    listing = ok(s["kasse"].get(s["url"] + "transfers/"))
    row = next(r for r in listing["runs"] if r["id"] == run["id"])
    assert row["bank_orders"][0]["instant"] is True
    assert row["execution_date"] == timezone.localdate().isoformat()
    assert bezahlt(s, run["claim"])


def test_normale_ueberweisung_ohne_echtzeitkennzeichen(s, bank):
    url, state = bank(instant=True)
    zugang(s, url)
    run = lauf(s)
    first = einreichen_bank(s, run).json()
    weiter(s, first["task"], tan=TAN)
    assert state["transfers"][0]["instant"] is False
    assert "INST" not in state["transfers"][0]["pain"]


def test_bank_ohne_echtzeit(s, bank):
    url, state = bank()
    zugang(s, url)
    run = lauf(s)
    resp = einreichen_bank(s, run, instant=True)
    assert resp.status_code == 409 and resp.json()["code"] == "unsupported"
    assert "Echtzeit" in resp.json()["detail"]
    assert not state.get("transfers") and not bezahlt(s, run["claim"])


def test_bank_ohne_format(s, bank):
    url, _state = bank(pain09=False)
    zugang(s, url)
    run = lauf(s)
    resp = einreichen_bank(s, run)
    assert resp.status_code == 409 and resp.json()["code"] == "unsupported"
    assert not bezahlt(s, run["claim"])


def test_vier_augen_und_recht(s, bank, api):
    url, _state = bank()
    access = zugang(s, url)
    with tenant_context(s["org"].pk):
        BankAccess.objects.filter(pk=access).update(four_eyes=True)
    run = lauf(s)
    resp = einreichen_bank(s, run)
    assert resp.status_code == 409 and "Vier-Augen" in resp.json()["detail"]
    # Ohne Recht an der Kasse: nicht erlaubt
    resp = einreichen_bank(s, run, client=s["zweite"])
    assert resp.status_code == 403
    # Eine zweite Person mit Kassenrecht darf
    other = make_user("kasse2@example.org")
    give_role(
        other,
        s["org"],
        permissions=["finance.view", "finance.edit", "expenses.view", "expenses.edit"],
        name="Zweite Kasse",
    )
    resp = einreichen_bank(s, run, client=api(other))
    assert resp.status_code == 200, resp.json()


def test_ohne_bankzugang_kein_einreichen(s):
    run = lauf(s)
    listing = ok(s["kasse"].get(s["url"] + "transfers/"))
    assert listing["runs"][0]["bank"] == {"connected": False, "obstacle": ""}
    resp = einreichen_bank(s, run)
    assert resp.status_code == 409 and resp.json()["code"] == "order"


def test_ergebnis_lesen():
    report = fints_server.pain002(
        "<CdtTrfTxInf><PmtId><EndToEndId>E-1</EndToEndId></PmtId><CdtrAcct><Id>"
        "<IBAN>DE02120300000000202051</IBAN></Id></CdtrAcct></CdtTrfTxInf>",
        {"DE02120300000000202051": "RVMC"},
    )
    group, rows = payee_check._report(report)
    assert rows == {"E-1": {"status": "RVMC", "bank_name": "Erika Beispiel-Muster", "reason": ""}}
    assert payee_check._mask("DE02120300000000202051") == "DE02 … 2051"
