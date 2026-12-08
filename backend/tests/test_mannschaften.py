"""Mannschaften Stufe 1: Mannschaft, Kader, Trainingsgruppen, Saisonwechsel, Rechte,
Trainer im Mitgliederbereich (Konzept Mannschaften und Spielbetrieb). Erfundene Personen.
"""

import datetime

import pytest
from django.db import IntegrityError, transaction

from core.tenancy import tenant_context
from memberaccess.models import PortalAccess
from teams.models import Team, TeamMember
from tests.factories import give_role, make_member, make_user
from training.models import TrainingGroup

pytestmark = pytest.mark.django_db
JSON = "application/json"
SEASON = {"season_start": "2026-07-01", "season_end": "2027-06-30"}


def ok(resp, code=(200, 201)):
    assert resp.status_code in ((code,) if isinstance(code, int) else code), resp.content
    return resp.json() if resp.content else None


@pytest.fixture
def verein(orgs, api):
    org = orgs["a"]
    org.enabled_modules = sorted({*org.enabled_modules, "events", "portal", "training", "teams"})
    org.member_portal_enabled = True
    org.save()
    wart = make_user("sportwart@example.org")
    give_role(wart, org, permissions=["teams.edit", "teams.view"], name="Sportwart")
    leser = make_user("leser-teams@example.org")
    give_role(leser, org, permissions=["teams.view"], name="Mannschaften lesen")
    trainerin = make_member(org, "Tanja", "Trainer", birth_date=datetime.date(1985, 3, 1))
    tom = make_member(org, "Tom", "Torwart", birth_date=datetime.date(2014, 5, 2))
    mia = make_member(org, "Mia", "Mitte", birth_date=datetime.date(2015, 8, 9))
    leo = make_member(org, "Leo", "Links", birth_date=datetime.date(2013, 1, 20))
    accounts = {}
    for name, m in (("trainerin", trainerin), ("tom", tom)):
        user = make_user(f"{name}-teams@example.org")
        access = PortalAccess.objects.create(organization=org, membership=m, user=user)
        accounts[f"{name}_portal"] = (api(user), f"/api/portal/{access.pk}/teams/")
    with tenant_context(org.pk):
        gruppe = TrainingGroup.objects.create(
            organization=org,
            name="D-Jugend Dienstag",
            weekday=1,
            starts_at=datetime.time(17),
            ends_at=datetime.time(18, 30),
            location="Sporthalle Musterstadt",
            season_start=datetime.date(2026, 7, 1),
            season_end=datetime.date(2027, 6, 30),
        )
    return {
        "org": org,
        "wart": api(wart),
        "leser": api(leser),
        "url": f"/api/orgs/{org.pk}/teams/",
        "trainerin": trainerin,
        "tom": tom,
        "mia": mia,
        "leo": leo,
        "gruppe": gruppe,
        **accounts,
    }


def anlegen(v, **extra):
    data = {
        "name": "D-Jugend",
        "short_name": "D1",
        "sport": "Handball",
        "age_group": "D-Jugend",
        "league": "Kreisliga",
        "birth_year_from": 2014,
        "birth_year_to": 2015,
        "training_groups": [v["gruppe"].pk],
        **SEASON,
        **extra,
    }
    return ok(v["wart"].post(v["url"], data, content_type=JSON))


def aufnehmen(v, team, member, role="player", **extra):
    return ok(
        v["wart"].post(
            f"{v['url']}{team['id']}/members/",
            {"membership": member.pk, "role": role, **extra},
            content_type=JSON,
        )
    )


def test_mannschaft_mit_kader_und_training(verein):
    v = verein
    team = anlegen(v)
    assert team["training_groups"] == [v["gruppe"].pk]
    assert team["trainings"][0]["starts_at"] == "17:00"
    aufnehmen(v, team, v["trainerin"], role="coach")
    data = aufnehmen(v, team, v["tom"], number="1", position="Tor")
    assert [m["name"] for m in data["members"]] == ["Tanja Trainer", "Tom Torwart"]
    assert data["coaches"] == ["Tanja Trainer"] and data["players_count"] == 1
    # doppelt geht nicht
    resp = v["wart"].post(
        f"{v['url']}{team['id']}/members/", {"membership": v["tom"].pk}, content_type=JSON
    )
    assert resp.status_code == 400
    liste = ok(v["leser"].get(v["url"]))
    assert [t["name"] for t in liste["teams"]] == ["D-Jugend"]
    assert liste["season"] == {"start": "2026-07-01", "end": "2027-06-30"}
    # Suche für den Kader
    found = ok(v["wart"].get(f"{v['url']}{team['id']}/candidates/?q=mia"))["members"]
    assert found == [
        {"membership": v["mia"].pk, "name": "Mia Mitte", "birth_year": 2015, "in_team": False}
    ]


def test_rechte(verein):
    v = verein
    team = anlegen(v)
    assert v["leser"].post(v["url"], {"name": "x", **SEASON}, content_type=JSON).status_code == 403
    assert (
        v["leser"].patch(f"{v['url']}{team['id']}/", {"name": "y"}, content_type=JSON).status_code
        == 403
    )
    org = v["org"]
    org.enabled_modules = [m for m in org.enabled_modules if m != "teams"]
    org.save()
    assert v["wart"].get(v["url"]).status_code == 404


def test_eingaben_geprueft(verein):
    v = verein
    resp = v["wart"].post(
        v["url"],
        {"name": "", "season_start": "2027-07-01", "season_end": "2026-06-30"},
        content_type=JSON,
    )
    assert resp.status_code == 400 and "name" in resp.json()
    resp = v["wart"].post(
        v["url"],
        {"name": "A", "season_start": "2027-07-01", "season_end": "2026-06-30"},
        content_type=JSON,
    )
    assert resp.status_code == 400 and "season_end" in resp.json()
    resp = v["wart"].post(
        v["url"],
        {"name": "A", "birth_year_from": 2016, "birth_year_to": 2014, **SEASON},
        content_type=JSON,
    )
    assert resp.status_code == 400 and "birth_year_to" in resp.json()


def test_aendern_und_loeschen(verein):
    v = verein
    team = anlegen(v)
    data = ok(
        v["wart"].patch(
            f"{v['url']}{team['id']}/",
            {"league": "Bezirksliga", "training_groups": [], "version": team["version"]},
            content_type=JSON,
        )
    )
    assert data["league"] == "Bezirksliga" and data["trainings"] == []
    veraltet = v["wart"].patch(
        f"{v['url']}{team['id']}/", {"league": "x", "version": team["version"]}, content_type=JSON
    )
    assert veraltet.status_code == 409
    platz = aufnehmen(v, team, v["tom"])["members"][0]
    data = ok(
        v["wart"].patch(
            f"{v['url']}{team['id']}/members/{platz['id']}/",
            {"number": "12", "role": "player"},
            content_type=JSON,
        )
    )
    assert data["members"][0]["number"] == "12"
    data = ok(v["wart"].delete(f"{v['url']}{team['id']}/members/{platz['id']}/"))
    assert data["members"] == []
    assert v["wart"].delete(f"{v['url']}{team['id']}/").status_code == 204
    with tenant_context(v["org"].pk):
        assert not Team.objects.filter(pk=team["id"]).exists()


def test_saisonwechsel_nach_jahrgaengen(verein):
    v = verein
    d = anlegen(v)  # Jahrgänge 2014–2015
    c = anlegen(v, name="C-Jugend", short_name="C1", birth_year_from=2012, birth_year_to=2013)
    aufnehmen(v, d, v["trainerin"], role="coach")
    aufnehmen(v, d, v["tom"], number="1")  # 2014 → nächste Saison C-Jugend (2013–2014)
    aufnehmen(v, d, v["mia"])  # 2015 → bleibt D-Jugend (2015–2016)
    aufnehmen(v, c, v["leo"])  # 2013 → C-Jugend bleibt (2013–2014)
    neu = ok(
        v["wart"].post(
            f"{v['url']}next-season/",
            {"teams": [d["id"], c["id"]], "players": "birth_year"},
            content_type=JSON,
        )
    )["teams"]
    assert [t["season_start"] for t in neu] == ["2027-07-01", "2027-07-01"]
    with tenant_context(v["org"].pk):
        new_d = Team.objects.get(pk=neu[0]["id"])
        new_c = Team.objects.get(pk=neu[1]["id"])
        assert (new_d.birth_year_from, new_d.birth_year_to) == (2015, 2016)
        assert new_d.previous_id == d["id"]
        kader_d = {m.membership_id: m.role for m in new_d.members.all()}
        kader_c = {m.membership_id: m for m in new_c.members.all()}
        assert kader_d == {v["trainerin"].pk: "coach", v["mia"].pk: "player"}
        assert set(kader_c) == {v["tom"].pk, v["leo"].pk}
        # die Rückennummer bleibt nur in derselben Mannschaft
        assert kader_c[v["tom"].pk].number == ""
        assert list(new_d.trainings.values_list("group_id", flat=True)) == [v["gruppe"].pk]
    # Saisonauswahl
    liste = ok(v["leser"].get(f"{v['url']}?saison=2027-07-01"))
    assert {t["name"] for t in liste["teams"]} == {"D-Jugend", "C-Jugend"}
    assert len(liste["seasons"]) == 2


def test_mitgliederbereich(verein, api):
    v = verein
    team = anlegen(v, season_start="2026-01-01", season_end="2027-12-31")
    aufnehmen(v, team, v["trainerin"], role="coach")
    aufnehmen(v, team, v["tom"])
    # Spieler sieht Mannschaft und Kader ohne Jahrgänge, darf nichts ändern
    spieler, url = v["tom_portal"]
    mine = ok(spieler.get(url))["teams"]
    assert [t["name"] for t in mine] == ["D-Jugend"]
    assert mine[0]["can_manage"] is False
    assert "birth_year" not in mine[0]["members"][0]
    assert (
        spieler.post(
            f"{url}{team['id']}/members/", {"membership": v["mia"].pk}, content_type=JSON
        ).status_code
        == 403
    )
    # Trainerin nimmt auf, ändert und trägt aus
    trainerin, url = v["trainerin_portal"]
    data = ok(
        trainerin.post(
            f"{url}{team['id']}/members/", {"membership": v["mia"].pk}, content_type=JSON
        )
    )
    assert data["can_manage"] is True and len(data["members"]) == 3
    platz = next(m for m in data["members"] if m["membership"] == v["mia"].pk)
    data = ok(
        trainerin.patch(
            f"{url}{team['id']}/members/{platz['id']}/", {"number": "7"}, content_type=JSON
        )
    )
    assert next(m for m in data["members"] if m["id"] == platz["id"])["number"] == "7"
    ok(trainerin.delete(f"{url}{team['id']}/members/{platz['id']}/"))
    selbst = next(m for m in data["members"] if m["membership"] == v["trainerin"].pk)
    assert trainerin.delete(f"{url}{team['id']}/members/{selbst['id']}/").status_code == 403
    # fremde Mannschaft: nicht da
    andere = anlegen(v, name="Herren", season_start="2026-01-01", season_end="2027-12-31")
    assert (
        trainerin.post(
            f"{url}{andere['id']}/members/", {"membership": v["mia"].pk}, content_type=JSON
        ).status_code
        == 404
    )


def test_zeilenschutz(verein, orgs):
    v = verein
    team = anlegen(v)
    fremd = make_member(orgs["b"], "Fritz", "Fremd")
    with tenant_context(v["org"].pk), pytest.raises(IntegrityError), transaction.atomic():
        TeamMember.objects.create(organization=v["org"], team_id=team["id"], membership=fremd)
