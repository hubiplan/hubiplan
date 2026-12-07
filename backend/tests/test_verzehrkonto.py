"""Verzehrkonto: Artikel, Strichliste, Obergrenze, Zurücknehmen, Abrechnung per Rechnung,
Mitgliederbereich (Lückenliste 06.12.2026, Nr. 10). Erfundene Personen und Beträge.
"""

import datetime
from decimal import Decimal

import pytest
from django.db import IntegrityError, transaction

from billing.models import Invoice
from core.tenancy import tenant_context
from finance.models import Category
from memberaccess.models import PortalAccess
from portal.member_views import _tab_balance
from tabs.models import TabEntry, TabItem
from tests.factories import give_role, make_member, make_user

pytestmark = pytest.mark.django_db
JSON = "application/json"


def ok(resp, code=(200, 201)):
    assert resp.status_code in ((code,) if isinstance(code, int) else code), resp.content
    return resp.json() if resp.content else None


@pytest.fixture
def verzehr(orgs, api):
    org = orgs["a"]
    org.enabled_modules = sorted({*org.enabled_modules, "finance", "billing", "portal", "tabs"})
    org.member_portal_enabled = True
    org.save()
    wirt = make_user("wirt@example.org")
    give_role(wirt, org, permissions=["tabs.edit", "tabs.view"], name="Thekendienst")
    kasse = make_user("kasse-verzehr@example.org")
    give_role(kasse, org, permissions=["tabs.edit", "tabs.view", "billing.edit"], name="Kassierer")
    leser = make_user("leser-verzehr@example.org")
    give_role(leser, org, permissions=["tabs.view"], name="Verzehr lesen")
    anna = make_member(org, "Anna", "Muster")
    bernd = make_member(org, "Bernd", "Beispiel")
    user = make_user("anna-verzehr@example.org")
    access = PortalAccess.objects.create(organization=org, membership=anna, user=user)
    with tenant_context(org.pk):
        cat = Category.objects.create(organization=org, name="Vereinsheim", kind="income")
    url = f"/api/orgs/{org.pk}/tabs/"
    s = {
        "org": org,
        "wirt": api(wirt),
        "kasse": api(kasse),
        "leser": api(leser),
        "anna": anna,
        "bernd": bernd,
        "access": access,
        "portal": (api(user), f"/api/portal/{access.pk}/tabs/"),
        "url": url,
        "cat": cat,
    }
    s["pils"] = ok(
        s["wirt"].post(url + "items/", {"name": "Pils 0,3 l", "price": "2,20"}, content_type=JSON),
        201,
    )
    s["wurst"] = ok(
        s["wirt"].post(
            url + "items/",
            {"name": "Bratwurst", "price": "3.50", "vat_rate": "7"},
            content_type=JSON,
        ),
        201,
    )
    return s


def striche(s, member, *lines, client="wirt", **extra):
    body = {
        "membership": member.pk,
        "lines": [{"item": item["id"], "quantity": n} for item, n in lines],
        **extra,
    }
    return s[client].post(s["url"] + "entries/", body, content_type=JSON)


def test_ohne_modul_nicht_erreichbar(orgs, api):
    org = orgs["a"]
    user = make_user("ohne-modul@example.org")
    give_role(user, org, permissions=["tabs.edit", "tabs.view"], name="Theke")
    assert api(user).get(f"/api/orgs/{org.pk}/tabs/").status_code == 404


def test_artikel_pruefen_und_anlegen(verzehr):
    s = verzehr
    assert s["pils"]["price"] == "2.20" and s["pils"]["vat_rate"] == "19"
    assert s["wurst"]["vat_rate"] == "7"
    bad = s["wirt"].post(s["url"] + "items/", {"name": "", "price": "x"}, content_type=JSON)
    assert bad.status_code == 400
    teuer = s["wirt"].post(
        s["url"] + "items/", {"name": "Fass", "price": "5000"}, content_type=JSON
    )
    assert teuer.status_code == 400
    data = ok(s["leser"].get(s["url"]))
    assert [i["name"] for i in data["items"]] == ["Bratwurst", "Pils 0,3 l"]
    assert data["can_edit"] is False and data["can_settle"] is False


def test_nur_lesen_darf_keine_striche(verzehr):
    s = verzehr
    assert striche(s, s["anna"], (s["pils"], 1), client="leser").status_code == 403
    assert s["leser"].get(s["url"] + "members/?q=Muster").status_code == 403


def test_striche_eintragen_und_kontostand(verzehr):
    s = verzehr
    data = ok(striche(s, s["anna"], (s["pils"], 3), (s["wurst"], 1)), 201)
    assert data["balance"] == "10.10"
    assert {e["name"] for e in data["entries"]} == {"Pils 0,3 l", "Bratwurst"}
    found = ok(s["wirt"].get(s["url"] + "members/?q=anna"))["members"]
    assert found == [
        {
            "id": s["anna"].pk,
            "name": found[0]["name"],
            "number": found[0]["number"],
            "balance": "10.10",
        }
    ]
    overview = ok(s["leser"].get(s["url"]))
    assert overview["summary"] == {"open_total": "10.10", "open_members": 1}
    assert overview["accounts"][0]["count"] == 4
    # Preisänderung später ändert die Striche nicht
    ok(
        s["wirt"].patch(
            s["url"] + f"items/{s['pils']['id']}/", {"price": "2.50"}, content_type=JSON
        )
    )
    assert ok(s["leser"].get(s["url"]))["summary"]["open_total"] == "10.10"


def test_fremdes_mitglied_und_tag_pruefen(verzehr, orgs):
    s = verzehr
    fremd = make_member(orgs["b"], "Fritz", "Fremd")
    assert striche(s, fremd, (s["pils"], 1)).status_code == 400
    future = (datetime.date.today() + datetime.timedelta(days=2)).isoformat()
    assert striche(s, s["anna"], (s["pils"], 1), day=future).status_code == 400
    assert striche(s, s["anna"], (s["pils"], 99)).status_code == 400
    assert striche(s, s["anna"]).status_code == 400


def test_obergrenze(verzehr):
    s = verzehr
    ok(s["wirt"].patch(s["url"] + "settings/", {"limit": "5"}, content_type=JSON))
    ok(striche(s, s["anna"], (s["pils"], 2)), 201)
    zu_viel = striche(s, s["anna"], (s["pils"], 1))
    assert zu_viel.status_code == 400
    assert "Obergrenze" in str(zu_viel.json())
    ok(s["wirt"].patch(s["url"] + "settings/", {"limit": ""}, content_type=JSON))
    ok(striche(s, s["anna"], (s["pils"], 1)), 201)


def test_zuruecknehmen(verzehr):
    s = verzehr
    entry = ok(striche(s, s["anna"], (s["pils"], 2)), 201)["entries"][0]
    done = ok(s["wirt"].post(s["url"] + f"entries/{entry['id']}/cancel/"))
    assert done["state"] == "cancelled"
    again = s["wirt"].post(s["url"] + f"entries/{entry['id']}/cancel/")
    assert again.status_code == 400
    assert ok(s["leser"].get(s["url"]))["summary"]["open_total"] == "0.00"
    alle = ok(s["leser"].get(s["url"] + "entries/?alle=1"))["entries"]
    assert [e["state"] for e in alle] == ["cancelled"]


def test_abrechnen_per_rechnung(verzehr):
    s = verzehr
    ok(s["kasse"].patch(s["url"] + "settings/", {"category": s["cat"].pk}, content_type=JSON))
    ok(striche(s, s["anna"], (s["pils"], 3), (s["wurst"], 2)), 201)
    ok(striche(s, s["anna"], (s["pils"], 1)), 201)
    ok(striche(s, s["bernd"], (s["wurst"], 1)), 201)
    # Thekendienst ohne Rechnungsrecht darf nicht abrechnen
    assert s["wirt"].post(s["url"] + "settle/", {}, content_type=JSON).status_code == 403
    data = ok(
        s["kasse"].post(s["url"] + "settle/", {"members": [s["anna"].pk]}, content_type=JSON), 201
    )
    assert len(data["invoices"]) == 1 and data["invoices"][0]["total"] == "15.80"
    with tenant_context(s["org"].pk):
        invoice = Invoice.objects.get(pk=data["invoices"][0]["id"])
        lines = list(invoice.lines.order_by("position"))
        assert invoice.membership_id == s["anna"].pk
        assert invoice.payment_category_id == s["cat"].pk
        assert [(line.text, line.amount, line.vat_rate) for line in lines] == [
            ("2 × Bratwurst", Decimal("7.00"), Decimal("7.00")),
            ("4 × Pils 0,3 l", Decimal("8.80"), Decimal("19.00")),
        ]
        assert not TabEntry.objects.filter(membership=s["anna"], invoice__isnull=True).exists()
    assert data["summary"] == {"open_total": "3.50", "open_members": 1}
    billed = TabEntry.objects.filter(membership=s["anna"]).first()
    assert s["kasse"].post(s["url"] + f"entries/{billed.pk}/cancel/").status_code == 400
    # Nichts mehr offen für Anna
    nochmal = s["kasse"].post(s["url"] + "settle/", {"members": [s["anna"].pk]}, content_type=JSON)
    assert nochmal.status_code == 400


def test_artikel_mit_strichen_nicht_loeschen(verzehr):
    s = verzehr
    ok(striche(s, s["anna"], (s["pils"], 1)), 201)
    assert s["wirt"].delete(s["url"] + f"items/{s['pils']['id']}/").status_code == 400
    assert s["wirt"].delete(s["url"] + f"items/{s['wurst']['id']}/").status_code == 204
    gone = ok(
        s["wirt"].patch(
            s["url"] + f"items/{s['pils']['id']}/", {"active": False}, content_type=JSON
        )
    )
    assert gone["active"] is False
    assert striche(s, s["anna"], (s["pils"], 1)).status_code == 400


def test_mitgliederbereich(verzehr):
    s = verzehr
    client, url = s["portal"]
    ok(s["wirt"].patch(s["url"] + "settings/", {"limit": "30"}, content_type=JSON))
    ok(striche(s, s["anna"], (s["pils"], 2)), 201)
    ok(striche(s, s["bernd"], (s["wurst"], 1)), 201)
    data = ok(client.get(url))
    assert data["balance"] == "4.40" and data["limit"] == "30.00"
    assert [e["name"] for e in data["open"]] == ["Pils 0,3 l"]
    assert "member_name" not in data["open"][0]
    assert _tab_balance(s["org"], s["access"]) == "4.40"
    ok(s["kasse"].post(s["url"] + "settle/", {}, content_type=JSON), 201)
    data = ok(client.get(url))
    assert data["balance"] == "0.00" and data["open"] == []
    assert len(data["invoices"]) == 1 and data["invoices"][0]["total"] == "4.40"


def test_zeilenschutz_strich_fremder_artikel(verzehr, orgs):
    s = verzehr
    other = orgs["b"]
    with tenant_context(other.pk):
        fremd = TabItem.objects.create(organization=other, name="Fremdbier", price="1.00")
    with tenant_context(s["org"].pk), pytest.raises(IntegrityError), transaction.atomic():
        TabEntry.objects.create(
            organization=s["org"],
            membership=s["anna"],
            item_id=fremd.pk,
            name="Fremdbier",
            price="1.00",
            quantity=1,
            day=datetime.date.today(),
        )
