"""Bilanz und GuV aus der Kasse, Abschlussposten, Kontenrahmen SKR 42/49 (erfundene Daten)."""

import datetime
from decimal import Decimal

import pytest

from core.tenancy import tenant_context
from finance import balance_sheet, kontenrahmen
from finance.models import Account, Booking, Category, FixedAsset, YearClosing, YearEndItem

pytestmark = pytest.mark.django_db
D = datetime.date


@pytest.fixture
def club(orgs):
    club = orgs["a"]
    club.enabled_modules = ["finance", "members", "billing", "tax"]
    club.save()
    return club


@pytest.fixture
def kasse(club):
    with tenant_context(club.pk):
        bank = Account.objects.create(
            organization=club,
            name="Girokonto",
            kind="bank",
            opening_date=D(2024, 1, 1),
            opening_balance=Decimal("20000"),
        )
        beitraege = Category.objects.create(organization=club, name="Mitgliedsbeiträge")
        material = Category.objects.create(organization=club, name="Büromaterial")
        anlagen = Category.objects.create(organization=club, name="Anschaffungen")
        nummer = iter(range(1, 100))

        def buche(datum, art, betrag, kategorie, text):
            return Booking.objects.create(
                organization=club,
                year=datum.year,
                number=next(nummer),
                date=datum,
                kind=art,
                amount=Decimal(betrag),
                account=bank,
                category=kategorie,
                text=text,
            )

        buche(D(2025, 3, 1), "income", "1000", beitraege, "Beiträge")
        buche(D(2025, 5, 1), "expense", "300", material, "Papier")
        zelt = buche(D(2025, 4, 10), "expense", "12000", anlagen, "Festzelt")
        FixedAsset.objects.create(
            organization=club,
            name="Festzelt",
            acquired_on=D(2025, 4, 10),
            cost=Decimal("12000"),
            method="linear",
            useful_life=10,
            booking=zelt,
        )
    return bank


def test_bilanz_geht_auf_und_ergebnis_periodengerecht(club, kasse):
    data = balance_sheet.report(club, 2025)
    a, p, guv = data["aktiva"], data["passiva"], data["income_statement"]
    # Bank: 20.000 + 1.000 − 300 − 12.000; Zelt: 12.000 − 9 Monate AfA (900)
    assert a["cash"] == Decimal("8700")
    assert a["fixed_assets"] == Decimal("11100.00")
    assert a["total"] == p["total"] == Decimal("19800.00")
    assert guv["cash_result"] == Decimal("-11300")
    keys = {r["key"]: r["amount"] for r in guv["corrections"]}
    assert keys["assets_purchase"] == Decimal("12000")
    assert keys["depreciation"] == Decimal("-900.00")
    assert guv["result"] == p["result"] == Decimal("-200.00")
    assert p["club_capital"] == Decimal("20000.00")
    assert data["warnings"] == []


def test_rueckstellung_mindert_ergebnis(club, kasse):
    with tenant_context(club.pk):
        YearEndItem.objects.create(
            organization=club, year=2025, kind="provision", text="Prüfung", amount=Decimal("500")
        )
    data = balance_sheet.report(club, 2025)
    assert data["passiva"]["provisions"] == Decimal("500")
    assert data["passiva"]["result"] == Decimal("-700.00")
    assert data["aktiva"]["total"] == Decimal("19800.00")
    assert data["passiva"]["equity"] == Decimal("19300.00")
    assert data["warnings"] == []
    # Im Folgejahr aufgelöst: das Ergebnis 2026 steigt um die Rückstellung
    later = balance_sheet.report(club, 2026)
    keys = {r["key"]: r["amount"] for r in later["income_statement"]["corrections"]}
    assert keys["provisions"] == Decimal("500")
    assert later["warnings"] == []


def test_nachtraeglich_geaenderter_anfangsbestand_gibt_hinweis(club, kasse):
    with tenant_context(club.pk):
        Account.objects.create(
            organization=club,
            name="Handkasse",
            kind="cash",
            opening_date=D(2024, 6, 1),
            opening_balance=Decimal("50"),
        )
    assert balance_sheet.report(club, 2025)["warnings"] == []
    with tenant_context(club.pk):
        FixedAsset.objects.create(
            organization=club,
            name="Geschenkter Pavillon",
            acquired_on=D(2025, 6, 1),
            cost=Decimal("600"),
            method="linear",
            useful_life=3,
        )
    assert balance_sheet.report(club, 2025)["warnings"][0]["kind"] == "difference"


def test_api_bilanz_und_abschlussposten(api, board_a, club, kasse):
    base = f"/api/orgs/{club.pk}/finance"
    resp = api(board_a).post(
        f"{base}/year-end-items/",
        {"year": 2025, "kind": "prepaid", "text": "Versicherung 2026", "amount": "240.00"},
        content_type="application/json",
    )
    assert resp.status_code == 201, resp.content
    item = resp.json()["id"]
    resp = api(board_a).get(f"{base}/balance-sheet/", {"jahr": 2025})
    assert resp.status_code == 200, resp.content
    data = resp.json()
    assert data["aktiva"]["prepaid"] == "240.00"
    assert data["aktiva"]["total"] == data["passiva"]["total"] == "20040.00"
    assert data["passiva"]["result"] == "40.00"
    assert data["items"][0]["text"] == "Versicherung 2026"
    bad = api(board_a).post(
        f"{base}/year-end-items/",
        {"year": 2025, "kind": "provision", "text": "Null", "amount": "0"},
        content_type="application/json",
    )
    assert bad.status_code == 400
    with tenant_context(club.pk):
        YearClosing.objects.create(organization=club, year=2025)
    resp = api(board_a).delete(f"{base}/year-end-items/{item}/")
    assert resp.status_code == 400
    assert YearEndItem.objects.filter(pk=item).exists()


def test_ohne_kasse_kein_zugriff(api, board_c, club):
    resp = api(board_c).get(f"/api/orgs/{club.pk}/finance/balance-sheet/")
    assert resp.status_code in (403, 404)


def test_kontenrahmen_vorschlaege(club, kasse):
    assert (
        kontenrahmen.suggest_category(Category(name="Mitgliedsbeiträge", kind="income"), "SKR42")
        == "4000"
    )
    rows = {r["name"]: r for r in kontenrahmen.suggestions(club, "SKR49")}
    assert rows["Girokonto"]["suggestion"] == "0945"
    assert rows["Mitgliedsbeiträge"]["suggestion"].startswith("2110")


def test_api_kontenrahmen_uebernehmen(api, board_a, club, kasse):
    url = f"/api/orgs/{club.pk}/finance/chart/"
    resp = api(board_a).get(url, {"skr": "SKR42"})
    assert resp.status_code == 200, resp.content
    rows = resp.json()["rows"]
    items = [{"type": r["type"], "id": r["id"], "datev_account": r["suggestion"]} for r in rows]
    resp = api(board_a).post(
        url, {"chart": "SKR42", "items": items}, content_type="application/json"
    )
    assert resp.status_code == 200, resp.content
    club.refresh_from_db()
    assert club.datev_chart == "SKR 42"
    assert resp.json()["current"] == "SKR42"
    with tenant_context(club.pk):
        assert Account.objects.get(pk=kasse.pk).datev_account == "1800"
    bad = api(board_a).post(
        url,
        {"chart": "SKR42", "items": [{**items[0], "datev_account": "12a"}]},
        content_type="application/json",
    )
    assert bad.status_code == 400
    assert (
        api(board_a)
        .post(url, {"chart": "SKR04", "items": []}, content_type="application/json")
        .status_code
        == 400
    )
