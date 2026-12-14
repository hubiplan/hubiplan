"""KI-Schnittstelle: Vereinszahlen (nur Anzahlen und Summen, keine Namen). Alles erfunden."""

from __future__ import annotations

import datetime
import json
from decimal import Decimal

import pytest

from core.tenancy import tenant_context
from finance.models import Account, Booking, Category
from tests.vorrat.mcp_verein import call, club, connect, rpc  # noqa: F401

from .factories import give_role, make_member, make_user

pytestmark = pytest.mark.django_db(transaction=True)

NUMBERS = "verein.zahlen"
SCOPE = f"webseite.lesen {NUMBERS}"
TODAY = datetime.date.today()
D = datetime.date


@pytest.fixture
def zahlen(club):  # noqa: F811
    club.enabled_modules = [*club.enabled_modules, "finance"]
    club.save()
    make_member(club, "Anna", "Zahlenmuster", birth_date=D(2012, 3, 4), entry_date=D(2025, 2, 1))
    make_member(club, "Bernd", "Zahlenmuster", birth_date=D(1970, 6, 7))
    make_member(club, "Clara", "Zahlenmuster", birth_date=D(1971, 8, 9))
    make_member(club, "Dora", "Zahlenmuster", birth_date=D(1972, 1, 2))
    with tenant_context(club.pk):
        account = Account.objects.create(
            organization=club, name="Girokonto", kind="bank", opening_date=D(2020, 1, 1)
        )
        fest = Category.objects.create(organization=club, name="Sommerfest")
        Booking.objects.create(
            organization=club,
            year=TODAY.year,
            number=1,
            date=TODAY.replace(day=1),
            kind="income",
            amount=Decimal("250.00"),
            account=account,
            category=fest,
            text="Kuchenverkauf bei Erika Zahlenmuster",
        )
    user = make_user("ki-zahlen@example.org", first_name="Max", last_name="Muster")
    give_role(
        user,
        club,
        permissions=["members.view", "finance.view", "mcp.connect"],
        name="Vorstand",
    )
    return user


def tools(token) -> set[str]:
    return {t["name"] for t in rpc(token, "tools/list").json()["result"]["tools"]}


NAMES = {
    "vereinszahlen_mitglieder",
    "vereinszahlen_stichtag",
    "vereinszahlen_kasse",
    "vereinszahlen_kasse_entwicklung",
}


def test_nur_mit_eigenem_haken(club, zahlen):  # noqa: F811
    got = connect(zahlen, club, scope=SCOPE)
    assert not NAMES & tools(got["access_token"])
    got = connect(zahlen, club, scope=SCOPE, haken=[NUMBERS])
    assert NAMES <= tools(got["access_token"])


def test_zahlen_ohne_namen(club, zahlen):  # noqa: F811
    token = connect(zahlen, club, scope=SCOPE, haken=[NUMBERS])["access_token"]
    texts = {}
    for name, args in (
        (
            "vereinszahlen_mitglieder",
            {"von": "2025-01", "bis": f"{TODAY.year}-12", "raster": "jahr"},
        ),
        ("vereinszahlen_stichtag", {"stichtag": TODAY.isoformat(), "altersgruppen": "jugend"}),
        ("vereinszahlen_kasse", {"jahr": TODAY.year}),
        ("vereinszahlen_kasse_entwicklung", {}),
    ):
        text, failed = call(token, name, **args)
        assert not failed, text
        texts[name] = text
        # Keine Namen, Anschriften oder Buchungstexte
        for word in ("Zahlenmuster", "Lindenweg", "Musterstadt", "12345", "Kuchenverkauf"):
            assert word not in text, (name, word)

    members = json.loads(texts["vereinszahlen_mitglieder"])
    assert members["zusammenfassung"]["bestand_ende"] == 4
    assert sum(b["eintritte"] for b in members["abschnitte"]) == 1

    census = json.loads(texts["vereinszahlen_stichtag"])
    assert census["mitglieder"] == 4
    table = census["personen_nach_alter_und_geschlecht"]
    assert table["summe"] == 4
    cells = [c for row in table["zeilen"] for c in row["je_geschlecht"]]
    # Eine Jugendliche allein und drei Erwachsene: kleine Zellen verdeckt, Summen genau
    assert "verdeckt" in cells and 1 not in cells and 2 not in cells
    # Keine Zeile mit genau einer verdeckten Zelle (sonst über die Summe rückrechenbar)
    assert all(row["je_geschlecht"].count("verdeckt") != 1 for row in table["zeilen"])
    assert sorted(r["summe"] for r in table["zeilen"] if r["summe"]) == [1, 3]

    money = json.loads(texts["vereinszahlen_kasse"])
    assert money["summen"]["einnahmen"] == "250.00"
    assert money["kategorien"][0]["name"] == "Sommerfest"


def test_rechte_wie_in_der_oberflaeche(club, zahlen):  # noqa: F811
    user = make_user("ki-webseite@example.org")
    give_role(user, club, permissions=["webcontent.edit", "mcp.connect"], name="Redaktion")
    token = connect(user, club, scope=SCOPE, haken=[NUMBERS])["access_token"]
    text, failed = call(token, "vereinszahlen_mitglieder")
    assert failed
    text, failed = call(token, "vereinszahlen_kasse")
    assert failed


def test_falsche_angaben(club, zahlen):  # noqa: F811
    token = connect(zahlen, club, scope=SCOPE, haken=[NUMBERS])["access_token"]
    text, failed = call(token, "vereinszahlen_mitglieder", von="letztes Jahr")
    assert failed and "2026-01" in text
    text, failed = call(token, "vereinszahlen_stichtag", altersgruppen="schule")
    assert failed


def test_verdecken_nicht_zurueckrechenbar():
    """Prüfung 13.12., Nr. 2: Keine Zeile und keine Spalte mit genau einer verdeckten Zelle."""
    from mcpserver.club_numbers import _hidden

    grid = [
        [5, 1, 0],
        [7, 4, 0],
        [0, 0, 2],
        [9, 6, 3],
    ]
    hidden = _hidden(grid)
    assert {(0, 1), (2, 2)} <= hidden
    for i, row in enumerate(grid):
        assert sum((i, j) in hidden for j in range(len(row))) != 1
    for j in range(3):
        assert sum((i, j) in hidden for i in range(len(grid))) != 1
    # Besetzte Zellen vor leeren: in Zeile 0 kommt die 5 dazu, nicht die 0
    assert (0, 0) in hidden
    # Ohne kleine Zellen bleibt alles genau
    assert _hidden([[5, 4], [3, 8]]) == set()
