"""Bankanbindung FT2: Lastschriftlauf direkt bei der Bank einreichen (FinTS).

Die Bank ist der nachgebaute FinTS-Server aus ``tests/fints_server.py``. Je Block der
Lastschriftdatei (hier Erst- und Folgelastschriften) geht ein Sammelauftrag mit eigener TAN.
"""

import datetime
import re
from xml.etree import ElementTree as ET

import pytest
from django.core.cache import cache
from django.utils import timezone

from audit.models import AuditEntry
from billing import sepa_bank
from billing.models import DebitRun, Mandate
from core.tenancy import tenant_context
from finance import bank_fetch
from finance.models import Account, BankAccess, BankTask
from tests.vorrat.m11_sepa_abschluss import (
    JSON,
    NS,
    _private,  # noqa: F401
    base,  # noqa: F401
    c,  # noqa: F401
    club,  # noqa: F401
    fin,  # noqa: F401
    next_workday,
    open_invoice,
    setup,  # noqa: F401
)

from . import fints_server
from .factories import give_role, make_member, make_user

pytestmark = pytest.mark.django_db

PIN = "Kx4Ruv9Qp"  # kommt in keiner IBAN und keiner Kennung vor
TAN = fints_server.TAN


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
        return url, state

    yield _start
    for stop in stops:
        stop()


def zugang(c, fin, club, setup, url):
    """Einzugskonto mit der IBAN der nachgebauten Bank, Zugang eingerichtet."""
    with tenant_context(club.pk):
        Account.objects.filter(pk=setup["bank"]).update(iban=fints_server.IBAN)
        club.bank_access_enabled = True
        club.save(update_fields=["bank_access_enabled"])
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


def lauf(c, base, club, *, two_blocks=True):
    """Lauf mit einer Erst- und (optional) einer Folgelastschrift."""
    erika = make_member(club, "Erika", "Beispiel", "erika@example.org")
    otto = make_member(club, "Otto", "Muster", "otto@example.org")
    for m, holder in [(erika, "Erika Beispiel"), (otto, "Otto Muster")]:
        resp = c.post(
            f"{base}/mandates/",
            {
                "membership": m.pk,
                "holder": holder,
                "iban": "DE02120300000000202051",
                "signed_on": "2025-01-10",
            },
            content_type=JSON,
        )
        assert resp.status_code == 201, resp.json()
    if two_blocks:
        with tenant_context(club.pk):
            Mandate.objects.filter(membership=otto).update(last_used_on=datetime.date(2025, 3, 1))
    invoices = [open_invoice(c, base, erika), open_invoice(c, base, otto, "30.00")]
    resp = c.post(
        f"{base}/debits/",
        {"invoices": invoices, "collection_date": str(next_workday(6))},
        content_type=JSON,
    )
    assert resp.status_code == 201, resp.json()
    return resp.json()["id"]


def einreichen(c, base, run, **extra):
    return c.post(f"{base}/debits/{run}/bank/", {"pin": PIN, **extra}, content_type=JSON)


def weiter(c, fin, task, tan=TAN):
    return c.post(f"{fin}/bank-tasks/{task}/continue/", {"pin": PIN, "tan": tan}, content_type=JSON)


def bloecke(pain: str) -> list:
    root = ET.fromstring(pain.encode())  # noqa: S314 (eigene Ausgabe über den Testserver)
    return root.findall("p:CstmrDrctDbtInitn/p:PmtInf", NS)


def test_lauf_einreichen_je_block_mit_tan(c, base, fin, club, setup, bank):
    url, state = bank()
    zugang(c, fin, club, setup, url)
    run = lauf(c, base, club)

    info = c.get(f"{base}/debits/{run}/").json()
    assert info["bank"] == {"connected": True, "obstacle": ""}

    first = einreichen(c, base, run)
    assert first.status_code == 200, first.json()
    assert first.json()["status"] == "tan"
    task = first.json()["task"]
    second = weiter(c, fin, task)
    assert second.json()["status"] == "tan", second.json()
    done = weiter(c, fin, task)
    assert done.status_code == 200, done.json()
    answer = done.json()
    assert answer["status"] == "done" and answer["kind"] == "order"
    assert answer["complete"] is True and answer["accepted"] == 2

    # Jeder Auftrag hat genau einen Block mit passendem Kopf
    assert len(state["orders"]) == 2
    for number, pain in enumerate(state["orders"], start=1):
        blocks = bloecke(pain)
        assert len(blocks) == 1
        root = ET.fromstring(pain.encode())  # noqa: S314
        head = root.find("p:CstmrDrctDbtInitn/p:GrpHdr", NS)
        assert head.find("p:MsgId", NS).text.endswith(f"-{number}")
        assert head.find("p:NbOfTxs", NS).text == blocks[0].find("p:NbOfTxs", NS).text
        assert head.find("p:CtrlSum", NS).text == blocks[0].find("p:CtrlSum", NS).text
    sequences = sorted(bloecke(p)[0].find("p:PmtTpInf/p:SeqTp", NS).text for p in state["orders"])
    assert sequences == ["FRST", "RCUR"]

    data = c.get(f"{base}/debits/{run}/").json()
    assert data["bank_submitted_at"] and data["bank_submitted_by_name"]
    assert [o["order"] for o in data["bank_orders"]] == ["AUFTRAG-1", "AUFTRAG-2"]
    assert sorted(o["sum"] for o in data["bank_orders"]) == ["30.00", "60.00"]
    assert data["status"] == "created"  # gebucht wird erst, wenn das Geld da ist (FF-2)
    assert data["bank"]["obstacle"]

    # Kein zweites Einreichen, keine Datei mehr zum Hochladen
    again = einreichen(c, base, run)
    assert again.status_code == 409 and again.json()["code"] == "order"
    assert c.get(f"{base}/debits/{run}/xml/").status_code == 400

    with tenant_context(club.pk):
        assert BankTask.objects.get(pk=task).subject == f"debitrun:{run}"
        entries = AuditEntry.objects.filter(organization=club, object_id=str(run))
        assert any("bei der Bank eingereicht" in str(e.changes) for e in entries)
        # Die PIN steht nirgends
        assert PIN not in str(BankTask.objects.get(pk=task).dialog)
        assert PIN not in str(DebitRun.objects.get(pk=run).bank_orders)
    assert PIN.encode() not in b"".join(p.encode() for p in state["orders"])


def test_abgelehnter_block_bleibt_offen(c, base, fin, club, setup, bank):
    url, state = bank(reject_order=2)
    zugang(c, fin, club, setup, url)
    run = lauf(c, base, club)
    task = einreichen(c, base, run).json()["task"]
    assert weiter(c, fin, task).json()["status"] == "tan"
    failed = weiter(c, fin, task)
    assert failed.status_code == 409
    data = c.get(f"{base}/debits/{run}/").json()
    assert len(data["bank_orders"]) == 1
    assert data["bank_submitted_at"] is None
    assert data["bank"]["obstacle"] == ""

    # Nochmal: nur der fehlende Block geht an die Bank
    task = einreichen(c, base, run).json()["task"]
    done = weiter(c, fin, task).json()
    assert done["complete"] is True and done["accepted"] == 1
    accepted = [p for p in state["orders"] if p]
    assert len(accepted) == 2
    assert len({bloecke(p)[0].find("p:PmtInfId", NS).text for p in accepted}) == 2


def test_abgelaufene_freigabe_behaelt_angenommene_bloecke(c, base, fin, club, setup, bank):
    url, _state = bank()
    access_id = zugang(c, fin, club, setup, url)
    run = lauf(c, base, club)
    task = einreichen(c, base, run).json()["task"]
    assert weiter(c, fin, task).json()["status"] == "tan"
    with tenant_context(club.pk):
        BankTask.objects.filter(pk=task).update(
            expires_at=timezone.now() - datetime.timedelta(minutes=1)
        )
        bank_fetch.expire_tasks(BankAccess.objects.get(pk=access_id))
        stored = DebitRun.objects.get(pk=run)
        assert len(stored.bank_orders) == 1
        assert stored.bank_submitted_at is None
        assert BankTask.objects.get(pk=task).status == "expired"


def test_waehrend_der_freigabe_kein_zweiter_vorgang(c, base, fin, club, setup, bank):
    url, _state = bank()
    zugang(c, fin, club, setup, url)
    run = lauf(c, base, club, two_blocks=False)
    assert einreichen(c, base, run).json()["status"] == "tan"
    second = einreichen(c, base, run)
    assert second.status_code == 409 and second.json()["code"] == "busy"


def test_heruntergeladene_datei_braucht_bestaetigung(c, base, fin, club, setup, bank):
    url, _state = bank()
    zugang(c, fin, club, setup, url)
    run = lauf(c, base, club, two_blocks=False)
    assert c.get(f"{base}/debits/{run}/xml/").status_code == 200
    assert c.get(f"{base}/debits/{run}/").json()["downloaded_at"]
    warned = einreichen(c, base, run)
    assert warned.status_code == 409 and warned.json()["code"] == "downloaded"
    ok = einreichen(c, base, run, confirm_download=True)
    assert ok.json()["status"] == "tan"
    assert weiter(c, fin, ok.json()["task"]).json()["complete"] is True


def test_bank_ohne_format(c, base, fin, club, setup, bank):
    url, state = bank(pain08=False)
    zugang(c, fin, club, setup, url)
    run = lauf(c, base, club, two_blocks=False)
    resp = einreichen(c, base, run)
    assert resp.status_code == 409 and resp.json()["code"] == "unsupported"
    assert "herunterladen" in resp.json()["detail"]
    assert state["orders"] == []


def test_vier_augen(c, base, fin, club, setup, bank, api):
    url, _state = bank()
    access = zugang(c, fin, club, setup, url)
    resp = c.patch(f"{fin}/bank-access/{access}/", {"four_eyes": True}, content_type=JSON)
    assert resp.status_code == 200 and resp.json()["four_eyes"] is True
    run = lauf(c, base, club, two_blocks=False)
    own = einreichen(c, base, run)
    assert own.status_code == 409 and "Vier-Augen" in own.json()["detail"]

    zweite = make_user("kasse2@example.org")
    give_role(
        zweite,
        club,
        ["billing.view", "billing.edit", "finance.view", "finance.edit"],
        name="Kassierer",
    )
    other = api(zweite)
    assert other.get(f"{base}/debits/{run}/").json()["bank"]["obstacle"] == ""
    started = other.post(f"{base}/debits/{run}/bank/", {"pin": PIN}, content_type=JSON)
    assert started.json()["status"] == "tan", started.json()

    # Ohne Recht an der Kasse kein Einreichen
    nur_rechnungen = make_user("rechnungen@example.org")
    give_role(nur_rechnungen, club, ["billing.view", "billing.edit"], name="Rechnungen")
    denied = api(nur_rechnungen).post(f"{base}/debits/{run}/bank/", {"pin": PIN}, content_type=JSON)
    assert denied.status_code == 403


def test_ohne_bankzugang_kein_einreichen(c, base, club, setup):
    run = lauf(c, base, club, two_blocks=False)
    data = c.get(f"{base}/debits/{run}/").json()
    assert data["bank"]["connected"] is False
    resp = einreichen(c, base, run)
    assert resp.status_code == 409 and resp.json()["code"] == "order"


def test_bloecke_und_frist(c, base, club, setup):
    run_id = lauf(c, base, club)
    with tenant_context(club.pk):
        run = DebitRun.objects.get(pk=run_id)
        parts = sepa_bank.blocks(sepa_bank.run_xml(run))
        assert [p["sequence"] for p in parts] == ["FRST", "RCUR"]
        assert sum(p["count"] for p in parts) == 2
        assert all(re.search(r"<PmtInf>", p["xml"]) for p in parts)
        friday = datetime.date(2026, 12, 4)
        run.collection_date = friday  # am selben Tag ist es zu spät
        assert not sepa_bank.latest_collection_ok(run, today=friday)
        run.collection_date = datetime.date(2026, 12, 7)  # Montag
        assert sepa_bank.latest_collection_ok(run, today=friday)


def b2b_lauf(c, base, club):
    """Lauf mit einer Basis- (Erika) und einer Firmenlastschrift (Fördermitglied GmbH)."""
    from members.models import Membership
    from tests.vorrat.m2_members import make_types
    from tests.vorrat.organisationsmitglieder import admit_org

    types = make_types(club)
    resp = admit_org(c, club, types["foerder"])
    assert resp.status_code == 201, resp.json()
    firma = Membership.objects.get(pk=resp.json()["id"])
    erika = make_member(club, "Erika", "Beispiel", "erika@example.org")
    for m, holder, scheme in [(erika, "Erika Beispiel", "CORE"), (firma, "Musterbau GmbH", "B2B")]:
        resp = c.post(
            f"{base}/mandates/",
            {
                "membership": m.pk,
                "holder": holder,
                "iban": "DE02120300000000202051",
                "signed_on": "2025-01-10",
                "scheme": scheme,
            },
            content_type=JSON,
        )
        assert resp.status_code == 201, resp.json()
    invoices = [open_invoice(c, base, erika), open_invoice(c, base, firma, "30.00")]
    resp = c.post(
        f"{base}/debits/",
        {"invoices": invoices, "collection_date": str(next_workday(6))},
        content_type=JSON,
    )
    assert resp.status_code == 201, resp.json()
    return resp.json()["id"]


def test_firmenlastschrift_geht_als_hkbme(c, base, fin, club, setup, bank):
    url, state = bank()
    zugang(c, fin, club, setup, url)
    run = b2b_lauf(c, base, club)
    assert c.get(f"{base}/debits/{run}/").json()["bank"]["obstacle"] == ""
    task = einreichen(c, base, run).json()["task"]
    assert weiter(c, fin, task).json()["status"] == "tan"
    done = weiter(c, fin, task).json()
    assert done["status"] == "done" and done["complete"] is True, done
    assert sorted(state["codes"]) == ["BME", "DME"]
    for code, pain in zip(state["codes"], state["orders"], strict=True):
        local = bloecke(pain)[0].find("p:PmtTpInf/p:LclInstrm/p:Cd", NS).text
        assert local == ("B2B" if code == "BME" else "CORE")


def test_bank_ohne_firmenlastschrift(c, base, fin, club, setup, bank):
    url, state = bank(b2b=False)
    zugang(c, fin, club, setup, url)
    run = b2b_lauf(c, base, club)
    task = einreichen(c, base, run).json()["task"]
    done = weiter(c, fin, task)
    data = done.json()
    # Die Basislastschrift ist angenommen, die Firmenlastschrift bleibt für die Datei
    assert state["codes"] == ["DME"]
    assert "Firmenlastschriften" in str(data), data
    with tenant_context(club.pk):
        orders = DebitRun.objects.get(pk=run).bank_orders
    assert len(orders) == 1
