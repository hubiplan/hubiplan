"""Zuschüsse und Fördermittel (Lückenliste 06.12.2026, Nr. 8); erfundene Daten."""

import datetime
import io
from decimal import Decimal

import pytest
from django.utils import timezone
from openpyxl import load_workbook

from core.tenancy import tenant_context
from finance import grants
from finance.models import Account, Booking, Category, Grant

pytestmark = pytest.mark.django_db
JSON = "application/json"
D = datetime.date


@pytest.fixture
def club(orgs):
    club = orgs["a"]
    club.enabled_modules = ["finance", "members", "grants"]
    club.save()
    return club


@pytest.fixture
def kasse(club):
    with tenant_context(club.pk):
        account = Account.objects.create(
            organization=club, name="Girokonto", kind="bank", opening_date=D(2020, 1, 1)
        )
        cat = Category.objects.create(organization=club, name="Flutlicht", kind="both")
    return account, cat


def buchung(club, account, cat, number, amount, kind, grant=None, **kw):
    with tenant_context(club.pk):
        return Booking.objects.create(
            organization=club,
            year=2026,
            number=number,
            date=D(2026, 6, number),
            kind=kind,
            amount=Decimal(amount),
            account=account,
            category=cat,
            text="Flutlicht",
            grant=grant,
            **kw,
        )


def test_zahlen_und_frist(club, kasse):
    account, cat = kasse
    with tenant_context(club.pk):
        g = Grant.objects.create(
            organization=club,
            name="Flutlichtanlage",
            funder="Stadt Musterstadt",
            status=Grant.Status.GRANTED,
            amount_granted=Decimal("5000"),
            proof_due=D(2026, 7, 10),
        )
    buchung(club, account, cat, 1, "3000", "income", g)
    buchung(club, account, cat, 2, "1200", "expense", g)
    storniert = buchung(club, account, cat, 3, "500", "expense", g)
    buchung(club, account, cat, 4, "500", "income", None, cancels=storniert)
    row = grants.overview(club, today=D(2026, 7, 1))[0]
    assert row["received"] == Decimal("3000")
    assert row["used"] == Decimal("1200")
    assert row["unused"] == Decimal("1800")
    assert row["outstanding"] == Decimal("2000")
    assert row["deadline"] == {"kind": "proof", "date": D(2026, 7, 10), "overdue": False}
    perms = {"finance.view"}
    task = grants.tasks(club, perms, today=D(2026, 7, 1))
    assert [t["kind"] for t in task] == ["grant_proof"] and task[0]["highlight"] is False
    assert grants.tasks(club, perms, today=D(2026, 5, 1)) == []
    assert grants.tasks(club, perms, today=D(2026, 7, 11))[0]["highlight"] is True
    # Eingereicht: keine Erinnerung mehr
    with tenant_context(club.pk):
        Grant.objects.filter(pk=g.pk).update(proof_sent_on=D(2026, 7, 5))
    assert grants.tasks(club, perms, today=D(2026, 7, 11)) == []


def test_api_buchung_und_nachweis(api, board_a, club, kasse):
    account, cat = kasse
    c = api(board_a)
    fin = f"/api/orgs/{club.pk}/finance"
    resp = c.post(
        f"{fin}/grants/",
        {"name": "Vereinsheim", "funder": "Landessportbund", "status": "granted"},
        JSON,
    )
    # Bewilligt braucht den bewilligten Betrag
    assert resp.status_code == 400 and "amount_granted" in resp.json()
    resp = c.post(
        f"{fin}/grants/",
        {
            "name": "Vereinsheim",
            "funder": "Landessportbund",
            "status": "granted",
            "amount_granted": "2000.00",
            "proof_due": str(timezone.localdate() + datetime.timedelta(days=10)),
        },
        JSON,
    )
    assert resp.status_code == 201, resp.content
    pk = resp.json()["id"]
    assert resp.json()["outstanding"] == "2000.00"
    einnahme = buchung(club, account, cat, 1, "2000", "income")
    ausgabe = buchung(club, account, cat, 2, "750", "expense")
    for b in (einnahme, ausgabe):
        r = c.patch(f"{fin}/bookings/{b.pk}/", {"grant": pk}, JSON)
        assert r.status_code == 200, r.content
        assert r.json()["grant_name"] == "Vereinsheim"
    row = c.get(f"{fin}/grants/").json()[0]
    assert (row["received"], row["used"], row["unused"]) == ("2000.00", "750.00", "1250.00")
    rows = c.get(f"{fin}/grants/{pk}/bookings/").json()
    assert [r["kind"] for r in rows] == ["income", "expense"]
    datei = c.get(f"{fin}/grants/{pk}/proof/")
    assert datei.status_code == 200
    wb = load_workbook(io.BytesIO(datei.content))
    assert wb.sheetnames == ["Übersicht", "Auszahlungen", "Ausgaben"]
    assert wb["Ausgaben"].max_row == 2
    tasks = c.get(f"/api/orgs/{club.pk}/open-tasks/").json()["items"]
    assert any(t["kind"] == "grant_proof" for t in tasks)
    # Mit Buchungen nicht löschbar
    assert c.delete(f"{fin}/grants/{pk}/").status_code == 400
    # Umbuchungen gehören zu keinem Zuschuss
    with tenant_context(club.pk):
        konto2 = Account.objects.create(
            organization=club, name="Kasse", kind="cash", opening_date=D(2020, 1, 1)
        )
    umbuchung = buchung(club, account, None, 3, "10", "transfer", to_account=konto2)
    assert c.patch(f"{fin}/bookings/{umbuchung.pk}/", {"grant": pk}, JSON).status_code == 400


def test_abgelehnt_und_modul_aus(api, board_a, club, kasse):
    account, cat = kasse
    c = api(board_a)
    fin = f"/api/orgs/{club.pk}/finance"
    with tenant_context(club.pk):
        g = Grant.objects.create(
            organization=club, name="Bus", funder="Stiftung", status=Grant.Status.REJECTED
        )
    b = buchung(club, account, cat, 1, "10", "expense")
    assert c.patch(f"{fin}/bookings/{b.pk}/", {"grant": g.pk}, JSON).status_code == 400
    assert c.delete(f"{fin}/grants/{g.pk}/").status_code == 204
    club.enabled_modules = ["finance", "members"]
    club.save()
    assert c.get(f"{fin}/grants/").status_code == 404


def test_fremder_zuschuss(api, board_a, club, kasse, orgs):
    account, cat = kasse
    other = orgs["b"]
    other.enabled_modules = ["finance", "grants"]
    other.save()
    with tenant_context(other.pk):
        fremd = Grant.objects.create(organization=other, name="Fremd", funder="Stadt")
    b = buchung(club, account, cat, 1, "10", "expense")
    r = api(board_a).patch(
        f"/api/orgs/{club.pk}/finance/bookings/{b.pk}/", {"grant": fremd.pk}, JSON
    )
    assert r.status_code == 400
