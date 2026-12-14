"""Spieler des Spiels: Schalter je Mannschaft, Abstimmung nach dem Anpfiff (Spieler, Eltern,
Trainer), keine Stimme für sich selbst, Ergebnis erst nach dem Ende, Statistik, Auskunft,
Löschung und Aufräumen nach Saisonende. Erfundene Personen."""

import datetime

import pytest
from django.utils import timezone

from core.tenancy import rls_bypass, tenant_context
from members.auskunft import Anfrage
from teams import auskunft, tasks
from teams.models import Match, MatchVote, Team
from tests.vorrat.spiele import JSON, ok, spiel  # noqa: F401 – Fixture

pytestmark = pytest.mark.django_db


def abstimmen_an(s):
    with tenant_context(s["org"].pk):
        Team.objects.filter(pk=s["team"].pk).update(player_vote=True)


def spiel_vor(s, hours=2):
    data = ok(
        s["wart"].post(
            f"{s['url']}{s['team'].pk}/matches/",
            {
                "opponent": "TV Beispielhausen",
                "venue": "home",
                "starts_at": (timezone.localdate() + datetime.timedelta(days=3)).isoformat()
                + "T15:00",
                "location": "Sporthalle Musterstadt",
            },
            content_type=JSON,
        )
    )
    with tenant_context(s["org"].pk):
        match = Match.objects.select_related("event").get(pk=data["id"])
        start = timezone.now() - datetime.timedelta(hours=hours)
        match.event.starts_at = start
        match.event.ends_at = start + datetime.timedelta(hours=2)
        match.event.save()
    return data["id"]


def stimme(api, url, match_id, player, code=200):
    resp = api.post(f"{url}matches/{match_id}/vote/", {"player": player}, content_type=JSON)
    assert resp.status_code == code, resp.content
    return resp.json()


def test_ohne_schalter_keine_abstimmung(spiel):
    s = spiel
    match_id = spiel_vor(s)
    tom_api, tom_url, _a = s["tom_p"]
    assert ok(tom_api.get(f"{tom_url}matches/{match_id}/"))["vote"] is None
    out = stimme(tom_api, tom_url, match_id, s["mia"].pk, code=400)
    assert "player" in out


def test_abstimmen_und_ergebnis(spiel):
    s = spiel
    abstimmen_an(s)
    team = ok(s["wart"].get(f"{s['url']}{s['team'].pk}/"))
    assert team["player_vote"] is True
    match_id = spiel_vor(s)
    tom_api, tom_url, _a = s["tom_p"]
    data = ok(tom_api.get(f"{tom_url}matches/{match_id}/"))["vote"]
    assert data["open"] and data["can_vote"] and data["my_choice"] is None
    # Wählbar: die Spieler ohne sich selbst
    assert [c["name"] for c in data["candidates"]] == ["Mia Mitte"]
    # Sich selbst wählen geht nicht, Fremde und Trainer sind nicht wählbar
    stimme(tom_api, tom_url, match_id, s["tom"].pk, code=400)
    stimme(tom_api, tom_url, match_id, s["trainerin"].pk, code=400)
    stimme(tom_api, tom_url, match_id, s["fremd"].pk, code=400)
    out = stimme(tom_api, tom_url, match_id, s["mia"].pk)
    assert out["vote"]["my_choice"] == s["mia"].pk and out["vote"]["votes"] == 1
    # Während der Abstimmung kein Ergebnis
    assert out["vote"]["winners"] == []
    # Eltern stimmen für ihr Kind: dieselbe Stimme, kein zweites Mal
    eltern_api, eltern_url, _a = s["eltern_p"]
    out = stimme(eltern_api, eltern_url, match_id, s["mia"].pk)
    assert out["vote"]["votes"] == 1
    # Trainerin stimmt auch ab
    tr_api, tr_url, _a = s["trainerin_p"]
    out = stimme(tr_api, tr_url, match_id, s["tom"].pk)
    assert out["vote"]["votes"] == 2
    # Zurücknehmen
    out = stimme(tr_api, tr_url, match_id, "")
    assert out["vote"]["votes"] == 1 and out["vote"]["my_choice"] is None
    # Fremde (nicht im Kader) sehen das Spiel gar nicht
    fremd_api, fremd_url, _a = s["fremd_p"]
    assert fremd_api.post(
        f"{fremd_url}matches/{match_id}/vote/", {}, content_type=JSON
    ).status_code in (
        403,
        404,
    )
    # Nach dem Ende: Ergebnis für alle, Abstimmen nicht mehr
    with tenant_context(s["org"].pk):
        event = Match.objects.get(pk=match_id).event
        event.starts_at = timezone.now() - datetime.timedelta(days=4)
        event.ends_at = event.starts_at + datetime.timedelta(hours=2)
        event.save()
    data = ok(tom_api.get(f"{tom_url}matches/{match_id}/"))["vote"]
    assert data["closed"] and not data["open"] and not data["can_vote"]
    assert data["winners"] == [{"membership": s["mia"].pk, "name": "Mia Mitte", "votes": 1}]
    stimme(tom_api, tom_url, match_id, s["mia"].pk, code=400)
    # Verwaltung sieht dasselbe Ergebnis, Statistik zählt
    admin = ok(s["wart"].get(f"{s['url']}matches/{match_id}/"))
    assert admin["vote"]["winners"][0]["name"] == "Mia Mitte"
    stats = ok(s["wart"].get(f"{s['url']}{s['team'].pk}/stats/"))
    assert stats["player_vote"] is True
    mia = next(p for p in stats["players"] if p["name"] == "Mia Mitte")
    assert mia["player_of_match"] == 1


def test_vor_dem_anpfiff_und_abgesagt(spiel):
    s = spiel
    abstimmen_an(s)
    match_id = spiel_vor(s, hours=-24)
    tom_api, tom_url, _a = s["tom_p"]
    data = ok(tom_api.get(f"{tom_url}matches/{match_id}/"))["vote"]
    assert data["open"] is False and data["can_vote"] is False
    stimme(tom_api, tom_url, match_id, s["mia"].pk, code=400)


def test_nur_zusagen_waehlbar(spiel):
    s = spiel
    abstimmen_an(s)
    match_id = spiel_vor(s)
    tom_api, tom_url, _a = s["tom_p"]
    tr_api, tr_url, _a = s["trainerin_p"]
    # Nur Tom hat zugesagt: Mia war nicht dabei, darf weder wählen noch gewählt werden
    with tenant_context(s["org"].pk):
        from teams.models import MatchReply

        MatchReply.objects.create(
            organization=s["org"], match_id=match_id, membership=s["tom"], answer="yes"
        )
    data = ok(tr_api.get(f"{tr_url}matches/{match_id}/"))["vote"]
    assert [c["name"] for c in data["candidates"]] == ["Tom Torwart"]
    stimme(tr_api, tr_url, match_id, s["mia"].pk, code=400)
    stimme(tr_api, tr_url, match_id, s["tom"].pk)


def test_auskunft_loeschen_aufraeumen(spiel):
    s = spiel
    abstimmen_an(s)
    match_id = spiel_vor(s)
    tom_api, tom_url, _a = s["tom_p"]
    stimme(tom_api, tom_url, match_id, s["mia"].pk)
    with tenant_context(s["org"].pk):
        teil = auskunft.teil(Anfrage(membership=s["tom"], org=s["org"], org_ids=[s["org"].pk]))
    assert "spieler_des_spiels_stimmen" in teil["spiele.json"]
    assert "Mia Mitte" in teil["spiele.json"]
    # Nach Saisonende räumt der tägliche Lauf die Stimmen weg
    with tenant_context(s["org"].pk):
        Team.objects.filter(pk=s["team"].pk).update(
            season_end=timezone.localdate() - datetime.timedelta(days=1)
        )
    tasks.purge_reply_notes()
    with rls_bypass():
        assert not MatchVote.objects.filter(match_id=match_id).exists()


def test_uebersicht_zeigt_beendete_spiele_mit_wahl(spiel):
    """Die Apps sehen in ``teams/`` nur kommende Spiele; beendete mit Wahl kommen dazu."""
    s = spiel
    tom_api, tom_url, _a = s["tom_p"]
    match_id = spiel_vor(s, hours=3)
    team = ok(tom_api.get(tom_url))["teams"][0]
    assert team["vote_matches"] == []
    abstimmen_an(s)
    team = ok(tom_api.get(tom_url))["teams"][0]
    assert [m["id"] for m in team["vote_matches"]] == [match_id]
    assert team["vote_matches"][0]["vote"]["can_vote"] is True
    assert match_id not in [m["id"] for m in team["next_matches"]]
    # Nach mehr als sechs Tagen fällt es heraus
    with tenant_context(s["org"].pk):
        event = Match.objects.get(pk=match_id).event
        event.starts_at = timezone.now() - datetime.timedelta(days=7)
        event.ends_at = event.starts_at + datetime.timedelta(hours=2)
        event.save()
    assert ok(tom_api.get(tom_url))["teams"][0]["vote_matches"] == []
