"""Zehner- und Punktekarten: Kartenarten, Verkauf, Stempel bei Anwesenheit, Übersicht,
Mitgliederbereich (Lückenliste 07.12.2026). Erfundene Personen und Beträge.
"""

import datetime
from decimal import Decimal

import pytest

from billing.models import Invoice
from core.tenancy import tenant_context
from finance.models import Account, Booking, Category
from tests.factories import give_role, make_user
from tests.vorrat.training import (
    JSON,
    ok,
    setup,  # noqa: F401
)
from training import punchcards
from training.models import PunchCard, Stamp, TrainingSession

pytestmark = pytest.mark.django_db


@pytest.fixture
def karten(setup, api):
    s = setup
    org = s["org"]
    org.enabled_modules = sorted({*org.enabled_modules, "finance", "billing", "punchcards"})
    org.save()
    kasse = make_user("kasse-karten@example.org")
    give_role(
        kasse,
        org,
        permissions=["training.edit", "training.view", "billing.edit", "finance.edit"],
        name="Kasse und Sport",
    )
    with tenant_context(org.pk):
        bar = Account.objects.create(
            organization=org, name="Barkasse", kind="cash", opening_date=datetime.date(2020, 1, 1)
        )
        cat = Category.objects.create(organization=org, name="Schießstand", kind="income")
    s.update(
        kasse=api(kasse),
        cards=f"/api/orgs/{org.pk}/punch-cards/",
        bar=bar,
        cat=cat,
    )
    return s


def kartenart(s, **extra):
    data = {
        "name": "Zehnerkarte Schießstand",
        "price": "45,00",
        "units": 10,
        "valid_months": 12,
        "scope": "any",
        "category": s["cat"].pk,
        **extra,
    }
    return ok(s["kasse"].post(s["cards"] + "types/", data, content_type=JSON), 201)


def verkaufen(s, art, member, payment="cash", **extra):
    body = {
        "type": art["id"],
        "membership": member.pk,
        "payment": payment,
        "account": s["bar"].pk,
        **extra,
    }
    return s["kasse"].post(s["cards"], body, content_type=JSON)


def training(s, day, **extra):
    data = {"title": "Übungsabend", "date": day, "kind": "practice", **extra}
    return ok(s["chef"].post(s["url"], data, content_type=JSON), 201)


def anwesend(s, session_id, member, present=True):
    body = {"membership": member.pk, "present": present}
    return ok(s["chef"].post(f"{s['url']}{session_id}/attendance/", body, content_type=JSON))


def test_ohne_modul_nicht_erreichbar(setup):
    assert setup["chef"].get(f"/api/orgs/{setup['org'].pk}/punch-cards/").status_code == 404


def test_kartenart_pruefen(karten):
    s = karten
    resp = s["kasse"].post(
        s["cards"] + "types/", {"name": "X", "price": "5", "units": 0}, content_type=JSON
    )
    assert resp.status_code == 400 and "units" in resp.json()
    resp = s["kasse"].post(
        s["cards"] + "types/",
        {"name": "X", "price": "5", "units": 5, "scope": "group"},
        content_type=JSON,
    )
    assert resp.status_code == 400 and "group" in resp.json()
    art = kartenart(s)
    assert art["scope_label"] == "jedes Training" and art["price"] == "45.00"
    # Leser darf nichts anlegen
    resp = s["leser"].post(s["cards"] + "types/", {"name": "Y"}, content_type=JSON)
    assert resp.status_code == 403


def test_bar_verkaufen_bucht_in_die_kasse(karten):
    s = karten
    anna = s["people"]["Anna"]
    art = kartenart(s)
    card = ok(verkaufen(s, art, anna), 201)
    assert card["units"] == 10 and card["remaining"] == 10 and card["state"] == "active"
    assert card["valid_until"] is not None
    with tenant_context(s["org"].pk):
        booking = Booking.objects.get(pk=PunchCard.objects.get().booking_id)
        assert booking.amount == Decimal("45.00")
        assert booking.account_id == s["bar"].pk and booking.category_id == s["cat"].pk


def test_per_rechnung_verkaufen(karten):
    s = karten
    art = kartenart(s)
    card = ok(verkaufen(s, art, s["people"]["Bernd"], payment="invoice"), 201)
    assert card["invoice_number"]
    with tenant_context(s["org"].pk):
        invoice = Invoice.objects.get(pk=card["invoice"])
        assert invoice.status == Invoice.Status.OPEN
        assert invoice.total == Decimal("45.00")
        assert invoice.membership_id == s["people"]["Bernd"].pk


def test_verkauf_braucht_recht_der_kasse(karten):
    s = karten
    art = kartenart(s)
    resp = s["chef"].post(
        s["cards"],
        {"type": art["id"], "membership": s["people"]["Anna"].pk, "payment": "cash"},
        content_type=JSON,
    )
    assert resp.status_code == 400 and "payment" in resp.json()


def test_anwesenheit_stempelt_und_austragen_nimmt_zurueck(karten):
    s = karten
    anna = s["people"]["Anna"]
    art = kartenart(s, units=2)
    card = ok(verkaufen(s, art, anna), 201)
    today = punchcards.today().isoformat()
    t1 = training(s, today)
    anwesend(s, t1["id"], anna)
    detail = ok(s["kasse"].get(f"{s['cards']}{card['id']}/"))
    assert detail["used"] == 1 and detail["stamps"][0]["source"] == "auto"
    # Austragen nimmt den Stempel zurück, der Verlauf bleibt
    anwesend(s, t1["id"], anna, present=False)
    detail = ok(s["kasse"].get(f"{s['cards']}{card['id']}/"))
    assert detail["used"] == 0 and detail["stamps"][0]["cancelled"] is True
    # Wieder eintragen und ein zweites Training: Karte aufgebraucht
    anwesend(s, t1["id"], anna)
    t2 = training(s, today, title="Zweiter Abend")
    anwesend(s, t2["id"], anna)
    detail = ok(s["kasse"].get(f"{s['cards']}{card['id']}/"))
    assert detail["used"] == 2 and detail["state"] == "used"
    # Drittes Training: keine Karte mehr, Anwesenheit zählt trotzdem
    t3 = training(s, today, title="Dritter Abend")
    anwesend(s, t3["id"], anna)
    with tenant_context(s["org"].pk):
        assert Stamp.objects.filter(cancelled_at__isnull=True).count() == 2
    # Liste ohne ?alle=1 zeigt nur gültige Karten
    assert ok(s["kasse"].get(s["cards"]))["cards"] == []
    assert len(ok(s["kasse"].get(s["cards"] + "?alle=1"))["cards"]) == 1


def test_geltung_gruppe_und_art(karten):
    s = karten
    bernd = s["people"]["Bernd"]
    wettkampf = kartenart(s, name="Wettkampfkarte", scope="kind", kind="competition")
    ok(verkaufen(s, wettkampf, bernd), 201)
    today = punchcards.today().isoformat()
    t = training(s, today)
    anwesend(s, t["id"], bernd)
    with tenant_context(s["org"].pk):
        assert not Stamp.objects.exists()
    w = training(s, today, title="Rundenwettkampf", kind="competition")
    anwesend(s, w["id"], bernd)
    with tenant_context(s["org"].pk):
        assert Stamp.objects.get().session_id == w["id"]


def test_frueher_ablaufende_karte_zuerst(karten):
    s = karten
    carla = s["people"]["Carla"]
    ohne = kartenart(s, name="Ohne Ablauf", valid_months="")
    mit = kartenart(s, name="Mit Ablauf", valid_months=3)
    ok(verkaufen(s, ohne, carla), 201)
    kurz = ok(verkaufen(s, mit, carla), 201)
    t = training(s, punchcards.today().isoformat())
    anwesend(s, t["id"], carla)
    with tenant_context(s["org"].pk):
        assert Stamp.objects.get().card_id == kurz["id"]


def test_von_hand_stempeln_und_zuruecknehmen(karten):
    s = karten
    art = kartenart(s)
    card = ok(verkaufen(s, art, s["people"]["Anna"]), 201)
    url = f"{s['cards']}{card['id']}/stamps/"
    data = ok(s["kasse"].post(url, {"note": "Gastschießen"}, content_type=JSON), 201)
    assert data["used"] == 1 and data["stamps"][0]["source"] == "hand"
    stamp = data["stamps"][0]["id"]
    data = ok(s["kasse"].post(f"{s['cards']}stamps/{stamp}/cancel/"))
    assert data["used"] == 0
    resp = s["kasse"].post(url, {"date": "2001-01-01"}, content_type=JSON)
    assert resp.status_code == 400


def test_uebersicht_und_mitgliederbereich(karten):
    s = karten
    anna = s["people"]["Anna"]
    art = kartenart(s, valid_months=1)
    ok(verkaufen(s, art, anna), 201)
    t = training(s, punchcards.today().isoformat())
    anwesend(s, t["id"], anna)
    data = ok(s["kasse"].get(s["cards"]))
    o = data["overview"]
    assert o["active"] == 1 and o["open_units"] == 9 and o["open_value"] == "40.50"
    assert len(o["expiring"]) == 1
    assert o["revenue"][0]["total"] == "45.00"
    client, url, _access, _user = s["portals"]["Anna"]
    mine = ok(client.get(url))["punch_cards"]
    assert mine[0]["remaining"] == 9 and len(mine[0]["stamps"]) == 1
    # Bernd sieht Annas Karte nicht
    client, url, _access, _user = s["portals"]["Bernd"]
    assert ok(client.get(url))["punch_cards"] == []


def test_kartenart_mit_verkauf_nicht_loeschen(karten):
    s = karten
    art = kartenart(s)
    ok(verkaufen(s, art, s["people"]["Anna"]), 201)
    resp = s["kasse"].delete(f"{s['cards']}types/{art['id']}/")
    assert resp.status_code == 400
    frei = kartenart(s, name="Unverkauft")
    assert s["kasse"].delete(f"{s['cards']}types/{frei['id']}/").status_code == 204


def test_abgesagtes_training_stempelt_nicht(karten):
    s = karten
    anna = s["people"]["Anna"]
    ok(verkaufen(s, kartenart(s), anna), 201)
    t = training(s, punchcards.today().isoformat())
    with tenant_context(s["org"].pk):
        TrainingSession.objects.filter(pk=t["id"]).update(cancelled=True)
    anwesend(s, t["id"], anna)
    with tenant_context(s["org"].pk):
        assert not Stamp.objects.exists()
