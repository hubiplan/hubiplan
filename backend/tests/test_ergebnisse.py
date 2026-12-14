"""Mannschaften Stufe 4: Ergebnisse je Sportart, Torschützen, Saisonstatistik und die
Webseiten-Abschnitte „Mannschaft“ und „Spiele am Wochenende“. Alle Daten sind erfunden."""

import datetime

import pytest
from django.utils import timezone

from audit.models import AuditEntry
from core.tenancy import tenant_context
from teams import public, results
from teams.models import Match, Team
from tests.vorrat.spiele import JSON, ok, spiel  # noqa: F401 – Fixture
from website import home

pytestmark = pytest.mark.django_db


def neues_spiel(s, **extra):
    data = {
        "opponent": "TV Beispielhausen",
        "venue": "home",
        "starts_at": (timezone.localdate() + datetime.timedelta(days=3)).isoformat() + "T15:00",
        "location": "Sporthalle Musterstadt",
        **extra,
    }
    return ok(s["wart"].post(f"{s['url']}{s['team'].pk}/matches/", data, content_type=JSON))


def gespielt(s, match_id, days_ago=1):
    """Anpfiff in die Vergangenheit legen (angelegt werden nur kommende Spiele)."""
    with tenant_context(s["org"].pk):
        match = Match.objects.select_related("event").get(pk=match_id)
        start = timezone.now() - datetime.timedelta(days=days_ago)
        match.event.starts_at = start
        match.event.ends_at = start + datetime.timedelta(hours=2)
        match.event.save()
    return match


def sportart(s, sport, mode="auto"):
    with tenant_context(s["org"].pk):
        Team.objects.filter(pk=s["team"].pk).update(sport=sport, score_mode=mode)


def ergebnis(s, match_id, data, code=200):
    resp = s["wart"].put(f"{s['url']}matches/{match_id}/result/", data, content_type=JSON)
    assert resp.status_code == code, resp.content
    return resp.json()


def test_art_nach_sportart():
    t = Team(sport="Tischtennis")
    assert results.mode(t) == "sets"
    t.sport = "Beachvolleyball"
    assert results.mode(t) == "sets"
    t.sport = "Fußball"
    assert results.mode(t) == "goals"
    t.sport = "Handball"
    assert results.mode(t) == "goals"
    t.sport = "Sportschießen"
    assert results.mode(t) == "plain"
    t.score_mode = "goals"
    assert results.mode(t) == "goals"


def test_tore_mit_torschuetzen(spiel):
    s = spiel
    sportart(s, "Fußball")
    m = neues_spiel(s)
    # vor dem Anpfiff noch kein Ergebnis
    assert "own" in ergebnis(s, m["id"], {"own": 1, "opponent": 0}, 400)
    gespielt(s, m["id"])
    tom, mia, trainerin = s["tom"].pk, s["mia"].pk, s["trainerin"].pk
    # Torschützen nur aus dem Kader und nicht mehr als Tore
    assert "scorers" in ergebnis(
        s, m["id"], {"own": 2, "opponent": 1, "scorers": [{"membership": trainerin}]}, 400
    )
    assert "scorers" in ergebnis(
        s, m["id"], {"own": 1, "opponent": 1, "scorers": [{"membership": tom, "goals": 2}]}, 400
    )
    data = ergebnis(
        s,
        m["id"],
        {
            "own": 3,
            "opponent": 1,
            "note": "n. V.",
            "scorers": [{"membership": tom, "goals": 2}, {"membership": mia}],
        },
    )
    assert data["status"] == "played"
    assert data["score_mode"] == "goals"
    assert data["result"]["text"] == "3:1 n. V."
    assert data["result"]["outcome"] == "win"
    assert [(x["membership"], x["goals"]) for x in data["scorers"]] == [(tom, 2), (mia, 1)]
    with tenant_context(s["org"].pk):
        entries = AuditEntry.objects.filter(object_type="match", object_id=str(m["id"]))
        assert any("Ergebnis" in (e.changes or {}) for e in entries)
    # auswärts steht der Gegner vorn
    with tenant_context(s["org"].pk):
        Match.objects.filter(pk=m["id"]).update(venue="away")
    away = ok(s["wart"].get(f"{s['url']}matches/{m['id']}/"))
    assert away["result"]["text"] == "1:3 n. V."
    # Statistik: ein Sieg, Tore und Torschützen
    stats = ok(s["wart"].get(f"{s['url']}{s['team'].pk}/stats/"))
    assert stats["mode"] == "goals"
    assert stats["table"] == {
        "played": 1,
        "won": 1,
        "drawn": 0,
        "lost": 0,
        "for": 3,
        "against": 1,
    }
    assert stats["players"][0] == {
        "membership": tom,
        "name": stats["players"][0]["name"],
        "appearances": 0,
        "goals": 2,
        "player_of_match": 0,
    }
    # zurücknehmen
    cleared = ergebnis(s, m["id"], {"clear": True})
    assert cleared["result"] is None and cleared["scorers"] == []
    assert cleared["status"] == "scheduled"


def test_saetze(spiel):
    s = spiel
    sportart(s, "Volleyball")
    m = neues_spiel(s)
    gespielt(s, m["id"])
    assert "sets" in ergebnis(s, m["id"], {"sets": [[25, 25]]}, 400)
    assert "scorers" in ergebnis(
        s,
        m["id"],
        {"sets": [[25, 20]], "scorers": [{"membership": s["tom"].pk}]},
        400,
    )
    data = ergebnis(s, m["id"], {"sets": [[25, 20], [22, 25], [25, 18], [25, 23]]})
    assert data["result"]["own"] == 3 and data["result"]["opponent"] == 1
    assert data["result"]["text"].startswith("3:1 (25:20, 22:25, 25:18, 25:23)")
    assert data["result"]["outcome"] == "win"


def test_nur_endstand_und_abgesagt(spiel):
    s = spiel
    sportart(s, "Sportschießen")
    m = neues_spiel(s)
    gespielt(s, m["id"])
    data = ergebnis(s, m["id"], {"own": 1480, "opponent": 1475})
    assert data["score_mode"] == "plain"
    assert data["result"]["outcome"] == "win"
    with tenant_context(s["org"].pk):
        Match.objects.filter(pk=m["id"]).update(status="cancelled")
    assert "own" in ergebnis(s, m["id"], {"own": 1, "opponent": 1}, 400)


def test_mitgliederbereich_ergebnis_nur_trainer(spiel):
    s = spiel
    sportart(s, "Handball")
    m = neues_spiel(s)
    gespielt(s, m["id"])
    tom_api, tom_url, _ = s["tom_p"]
    resp = tom_api.put(
        f"{tom_url}matches/{m['id']}/result/", {"own": 20, "opponent": 18}, content_type=JSON
    )
    assert resp.status_code in (403, 404)
    trainer_api, trainer_url, _ = s["trainerin_p"]
    data = ok(
        trainer_api.put(
            f"{trainer_url}matches/{m['id']}/result/",
            {"own": 20, "opponent": 18},
            content_type=JSON,
        )
    )
    assert data["result"]["text"] == "20:18"
    # Statistik sieht der Kader, Fremde nicht
    assert ok(tom_api.get(f"{tom_url}{s['team'].pk}/stats/"))["table"]["won"] == 1
    fremd_api, fremd_url, _ = s["fremd_p"]
    assert fremd_api.get(f"{fremd_url}{s['team'].pk}/stats/").status_code in (403, 404)


class Site:
    def __init__(self, org):
        self.org = org


def test_webseite_mannschaft_und_wochenende(spiel):
    s = spiel
    sportart(s, "Fußball")
    org = s["org"]
    site = Site(org)
    with tenant_context(org.pk):
        Team.objects.filter(pk=s["team"].pk).update(league="Kreisliga A")
    # ohne „Auf der Webseite zeigen“ nichts
    assert public.team_block(org, s["team"].pk) is None
    assert home._pruefe_team({"team": s["team"].pk}, {"teams": set()}, "")["team"] is None
    ok(
        s["wart"].patch(
            f"{s['url']}{s['team'].pk}/",
            {"website": True, "version": s["team"].version},
            content_type=JSON,
        )
    )
    alt = neues_spiel(s, opponent="SV Altdorf")
    gespielt(s, alt["id"], days_ago=8)
    ergebnis(s, alt["id"], {"own": 2, "opponent": 2, "scorers": [{"membership": s["tom"].pk}]})
    neu = neues_spiel(s, opponent="FC Neuhausen")

    block = home.ZEIGEN["team"](site, {"team": s["team"].pk}, "Unsere D-Jugend", [], {}, None)
    team = block["team"]
    assert team["name"] == "D-Jugend" and team["league"] == "Kreisliga A"
    assert [m["opponent"] for m in team["upcoming"]] == ["FC Neuhausen"]
    assert [(m["opponent"], m["result"], m["outcome"]) for m in team["last"]] == [
        ("SV Altdorf", "2:2", "draw")
    ]
    # keine Namen von Personen auf der Webseite
    text = str(block)
    for person in ("Tom", "Mia", "Tanja"):
        assert person not in text

    # Spiele am Wochenende: das Spiel auf den kommenden Samstag legen
    day = timezone.localdate()
    saturday = day + datetime.timedelta(days=(5 - day.weekday()) % 7)
    if day.weekday() == 6:
        saturday = day  # Sonntag gehört noch zum laufenden Wochenende
    with tenant_context(org.pk):
        match = Match.objects.select_related("event").get(pk=neu["id"])
        start = timezone.make_aware(datetime.datetime.combine(saturday, datetime.time(15)))
        match.event.starts_at = start
        match.event.ends_at = start + datetime.timedelta(hours=2)
        match.event.save()
    weekend = home.ZEIGEN["matches"](site, {}, "Spiele am Wochenende", [], {}, None)
    assert weekend["title"] == "Spiele am Wochenende"
    assert [m["opponent"] for m in weekend["matches"]] == ["FC Neuhausen"]
    assert weekend["matches"][0]["team"] == "D-Jugend"


def test_wochenende_von_freitag_bis_sonntag():
    montag = datetime.date(2026, 12, 7)
    assert public.weekend(montag) == (datetime.date(2026, 12, 11), datetime.date(2026, 12, 13))
    assert public.weekend(datetime.date(2026, 12, 11))[0] == datetime.date(2026, 12, 11)
    assert public.weekend(datetime.date(2026, 12, 12))[0] == datetime.date(2026, 12, 11)
    assert public.weekend(datetime.date(2026, 12, 13)) == (
        datetime.date(2026, 12, 11),
        datetime.date(2026, 12, 13),
    )
