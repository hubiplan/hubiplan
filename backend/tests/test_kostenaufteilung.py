"""Kosten aufteilen: Gesamtbetrag gleich oder nach Anteilen auf Mitglieder, Vereinsanteil,
Restcent, festgeschriebene Rechnungen, Prüfungen und Rechte. Erfundene Personen und Beträge."""

import datetime
from decimal import Decimal

import pytest

from billing import split
from billing.models import Invoice
from core.tenancy import tenant_context
from finance.models import Category
from tests.factories import give_role, make_member, make_user

pytestmark = pytest.mark.django_db
JSON = "application/json"


@pytest.fixture
def kasse(orgs, api):
    org = orgs["a"]
    org.enabled_modules = sorted({*org.enabled_modules, "finance", "billing"})
    org.save()
    wart = make_user("kasse-aufteilen@example.org")
    give_role(wart, org, permissions=["billing.edit", "billing.view"], name="Kassenwart")
    leser = make_user("leser-aufteilen@example.org")
    give_role(leser, org, permissions=["billing.view"], name="Kassenprüfer")
    people = [
        make_member(org, "Anna", "Ahorn", birth_date=datetime.date(1990, 1, 1)),
        make_member(org, "Ben", "Birke", birth_date=datetime.date(2012, 2, 2)),
        make_member(org, "Cara", "Eiche", birth_date=datetime.date(1985, 3, 3)),
    ]
    with tenant_context(org.pk):
        cat = Category.objects.create(organization=org, name="Mannschaftsfahrt", kind="income")
        out = Category.objects.create(organization=org, name="Material", kind="expense")
    return {
        "org": org,
        "wart": api(wart),
        "leser": api(leser),
        "url": f"/api/orgs/{org.pk}/billing/split/",
        "people": people,
        "cat": cat,
        "out": out,
    }


def body(k, **extra):
    return {
        "subject": "Mannschaftsfahrt Musterberg",
        "text": "Anteil Busfahrt",
        "total": "100.00",
        "category": k["cat"].pk,
        "people": [{"membership": m.pk} for m in k["people"]],
        **extra,
    }


def test_verteilen_mit_restcent():
    class M:
        pk = 1

    shares = [split.Share(M(), 1), split.Share(M(), 1), split.Share(M(), 1)]
    split.distribute(Decimal("100.00"), shares)
    assert [s.amount for s in shares] == [Decimal("33.34"), Decimal("33.33"), Decimal("33.33")]
    shares = [split.Share(M(), 2), split.Share(M(), 1), split.Share(M(), 1)]
    split.distribute(Decimal("10.00"), shares)
    assert [s.amount for s in shares] == [Decimal("5.00"), Decimal("2.50"), Decimal("2.50")]
    assert sum(s.amount for s in shares) == Decimal("10.00")


def test_vorschau_legt_nichts_an(kasse):
    k = kasse
    resp = k["wart"].post(k["url"], body(k, preview=True, club_share="40.00"), content_type=JSON)
    assert resp.status_code == 200, resp.content
    data = resp.json()
    assert data["split"] == "60.00"
    assert [p["amount"] for p in data["people"]] == ["20.00", "20.00", "20.00"]
    with tenant_context(k["org"].pk):
        assert not Invoice.objects.filter(organization=k["org"]).exists()
    choices = k["wart"].get(k["url"]).json()
    assert [c["name"] for c in choices["categories"]] == ["Mannschaftsfahrt"]


def test_rechnungen_nach_anteilen(kasse):
    k = kasse
    anna, ben, cara = k["people"]
    data = body(
        k,
        total="125,00",
        club_share="25,00",
        people=[
            {"membership": anna.pk, "share": 2},
            {"membership": ben.pk, "share": 1},
            {"membership": cara.pk, "share": 2},
        ],
    )
    resp = k["wart"].post(k["url"], data, content_type=JSON)
    assert resp.status_code == 201, resp.content
    out = resp.json()
    assert [p["amount"] for p in out["people"]] == ["40.00", "20.00", "40.00"]
    assert len(out["invoices"]) == 3
    with tenant_context(k["org"].pk):
        rows = Invoice.objects.filter(organization=k["org"]).order_by("pk")
        assert [r.status for r in rows] == ["open"] * 3
        assert [r.total for r in rows] == [Decimal("40.00"), Decimal("20.00"), Decimal("40.00")]
        assert {r.payment_category_id for r in rows} == {k["cat"].pk}
        first = rows[0]
        assert first.subject == "Mannschaftsfahrt Musterberg"
        line = first.lines.get()
        assert line.text == "Anteil Busfahrt"
        assert "Vereinsanteil" in line.detail and "Anteil 2" in line.detail


def test_pruefungen(kasse):
    k = kasse
    anna = k["people"][0]
    for extra, key in (
        ({"subject": ""}, "subject"),
        ({"total": "0"}, "total"),
        ({"total": "10.001"}, "total"),
        ({"club_share": "100.00"}, "club_share"),
        ({"people": []}, "people"),
        ({"people": [{"membership": anna.pk}, {"membership": anna.pk}]}, "people"),
        ({"people": [{"membership": anna.pk, "share": 0}]}, "people"),
        ({"people": [{"membership": 999999}]}, "people"),
        ({"category": k["out"].pk}, "category"),
        ({"due_date": "2020-01-01"}, "due_date"),
        ({"total": "0.02"}, "total"),
    ):
        resp = k["wart"].post(k["url"], body(k, **extra), content_type=JSON)
        assert resp.status_code == 400 and key in resp.json(), (extra, resp.content)


def test_rechte(kasse, orgs, api):
    k = kasse
    assert k["leser"].get(k["url"]).status_code == 200
    resp = k["leser"].post(k["url"], body(k), content_type=JSON)
    assert resp.status_code == 403
    # Mitglied eines anderen Vereins
    fremd = make_member(orgs["b"], "Fritz", "Fremd")
    resp = k["wart"].post(k["url"], body(k, people=[{"membership": fremd.pk}]), content_type=JSON)
    assert resp.status_code == 400


def test_doppelt_gesendet_nur_einmal(kasse):
    k = kasse
    head = {"HTTP_IDEMPOTENCY_KEY": "6f1c2b9e-1d2a-4c3b-9e8f-0a1b2c3d4e5f"}
    first = k["wart"].post(k["url"], body(k), content_type=JSON, **head)
    second = k["wart"].post(k["url"], body(k), content_type=JSON, **head)
    assert first.status_code == second.status_code == 201, second.content
    assert first.json()["invoices"] == second.json()["invoices"]
    with tenant_context(k["org"].pk):
        assert Invoice.objects.filter(organization=k["org"]).count() == 3
