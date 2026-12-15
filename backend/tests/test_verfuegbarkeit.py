"""Verfügbarkeitsabfragen einer Mannschaft: anlegen, antworten (selbst, Eltern, Trainer), Rechte,
Erinnerung, Spiel aus einem Termin mit übernommenen Zusagen, Aufräumen und Auskunft.
Erfundene Personen."""

import datetime

import pytest
from django.core import mail
from django.utils import timezone

from core.tenancy import rls_bypass, tenant_context
from members.auskunft import Anfrage
from portal.member_views import portal_summary
from teams import auskunft, polls
from teams.models import AvailabilityAnswer, AvailabilityPoll, Match, MatchReply
from tests.vorrat.spiele import JSON, bald, ok, spiel  # noqa: F401 – Fixture

pytestmark = pytest.mark.django_db


def neue_abfrage(s, **extra):
    data = {
        "title": "Hallenturnier im Januar",
        "note": "Bitte bis Freitag antworten.",
        "options": [
            {"starts_at": bald(days=10, hour=10), "label": "Samstag"},
            {"starts_at": bald(days=11, hour=10), "label": "Sonntag"},
        ],
        **extra,
    }
    return ok(s["wart"].post(f"{s['url']}{s['team'].pk}/polls/", data, content_type=JSON))


def test_anlegen_und_pruefen(spiel):
    s = spiel
    data = neue_abfrage(s)
    assert data["title"] == "Hallenturnier im Januar"
    assert [o["label"] for o in data["options"]] == ["Samstag", "Sonntag"]
    assert data["open"] is True and data["players"] == 2 and data["unanswered"] == 2
    assert {m["name"] for m in data["members"]} >= {"Tom Torwart", "Mia Mitte"}
    assert data["sent_at"] is not None
    url = f"{s['url']}{s['team'].pk}/polls/"
    # ohne Titel, ohne Termine, Termin in der Vergangenheit, doppelt
    for bad, key in (
        ({"title": "", "options": [{"starts_at": bald()}]}, "title"),
        ({"title": "X", "options": []}, "options"),
        ({"title": "X", "options": [{"starts_at": "2020-01-01T10:00"}]}, "options"),
        ({"title": "X", "options": [{"starts_at": bald()}, {"starts_at": bald()}]}, "options"),
    ):
        resp = s["wart"].post(url, bad, content_type=JSON)
        assert resp.status_code == 400 and key in resp.json(), resp.content
    listed = ok(s["wart"].get(url))
    assert [p["id"] for p in listed["polls"]] == [data["id"]]
    assert {a["value"] for a in listed["availability_answers"]} == {"yes", "no", "maybe"}


def test_antworten_selbst_eltern_trainer(spiel):
    s = spiel
    data = neue_abfrage(s)
    sa, so = (o["id"] for o in data["options"])
    tom_api, tom_url, _a = s["tom_p"]
    # Mitgliederbereich: Abfrage steht bei der Mannschaft
    teams = ok(tom_api.get(tom_url))["teams"]
    assert [p["id"] for p in teams[0]["polls"]] == [data["id"]]
    assert "members" not in teams[0]["polls"][0]
    out = ok(
        tom_api.post(
            f"{tom_url}polls/{data['id']}/answers/",
            {"answers": {str(sa): "yes", str(so): "no"}},
            content_type=JSON,
        )
    )
    assert out["my_answers"] == {str(sa): "yes", str(so): "no"}
    assert out["can_manage"] is False and "members" not in out
    # Eltern über den Zugang des Kindes
    eltern_api, eltern_url, _a = s["eltern_p"]
    out = ok(
        eltern_api.post(
            f"{eltern_url}polls/{data['id']}/answers/",
            {"answers": {str(so): "maybe"}},
            content_type=JSON,
        )
    )
    assert out["my_answers"] == {str(sa): "yes", str(so): "maybe"}
    assert AvailabilityAnswer.objects.get(option_id=so, membership=s["tom"]).by == "guardian"
    # Spieler antwortet nicht für andere, Fremde sehen nichts
    resp = tom_api.post(
        f"{tom_url}polls/{data['id']}/answers/",
        {"membership": s["mia"].pk, "answers": {str(sa): "yes"}},
        content_type=JSON,
    )
    assert resp.status_code == 403
    fremd_api, fremd_url, _a = s["fremd_p"]
    assert fremd_api.get(f"{fremd_url}polls/{data['id']}/").status_code == 404
    # Trainerin trägt für Mia ein und sieht alle Antworten
    tr_api, tr_url, _a = s["trainerin_p"]
    out = ok(
        tr_api.post(
            f"{tr_url}polls/{data['id']}/answers/",
            {"membership": s["mia"].pk, "answers": {str(sa): "yes"}},
            content_type=JSON,
        )
    )
    assert out["can_manage"] is True
    mia = next(m for m in out["members"] if m["membership"] == s["mia"].pk)
    assert mia["answers"][str(sa)] == {"answer": "yes", "by": "staff"}
    assert out["options"][0]["yes"] == 2 and out["unanswered"] == 0
    # Antwort zurücknehmen
    ok(
        tom_api.post(
            f"{tom_url}polls/{data['id']}/answers/",
            {"answers": {str(so): ""}},
            content_type=JSON,
        )
    )
    assert not AvailabilityAnswer.objects.filter(option_id=so, membership=s["tom"]).exists()
    # Nur der Kader antwortet (Verwaltung für ein Mitglied außerhalb)
    resp = s["wart"].post(
        f"{s['url']}polls/{data['id']}/answers/",
        {"membership": s["fremd"].pk, "answers": {str(sa): "yes"}},
        content_type=JSON,
    )
    assert resp.status_code == 400


def test_abgeschlossen_und_frist(spiel):
    s = spiel
    data = neue_abfrage(s)
    sa = data["options"][0]["id"]
    tom_api, tom_url, access = s["tom_p"]
    assert portal_summary(access)["teams_open"] == 1
    closed = ok(
        s["wart"].patch(f"{s['url']}polls/{data['id']}/", {"closed": True}, content_type=JSON)
    )
    assert closed["closed"] is True and closed["open"] is False
    assert portal_summary(access)["teams_open"] == 0
    resp = tom_api.post(
        f"{tom_url}polls/{data['id']}/answers/", {"answers": {str(sa): "yes"}}, content_type=JSON
    )
    assert resp.status_code == 400
    assert ok(tom_api.get(tom_url))["teams"][0]["polls"] == []
    # wieder öffnen, Frist vorbei → keine Antwort
    ok(s["wart"].patch(f"{s['url']}polls/{data['id']}/", {"closed": False}, content_type=JSON))
    with tenant_context(s["org"].pk):
        AvailabilityPoll.objects.filter(pk=data["id"]).update(
            deadline=timezone.now() - datetime.timedelta(minutes=1)
        )
    resp = tom_api.post(
        f"{tom_url}polls/{data['id']}/answers/", {"answers": {str(sa): "yes"}}, content_type=JSON
    )
    assert resp.status_code == 400


def test_termine_aendern_behaelt_antworten(spiel):
    s = spiel
    data = neue_abfrage(s)
    sa, so = (o["id"] for o in data["options"])
    tom_api, tom_url, _a = s["tom_p"]
    ok(
        tom_api.post(
            f"{tom_url}polls/{data['id']}/answers/",
            {"answers": {str(sa): "yes", str(so): "no"}},
            content_type=JSON,
        )
    )
    out = ok(
        s["wart"].patch(
            f"{s['url']}polls/{data['id']}/",
            {
                "version": data["version"],
                "options": [
                    {"id": sa, "starts_at": data["options"][0]["starts_at"], "label": "Sa"},
                    {"starts_at": bald(days=12, hour=11)},
                ],
            },
            content_type=JSON,
        )
    )
    assert [o["label"] for o in out["options"]] == ["Sa", ""]
    assert out["options"][0]["yes"] == 1
    assert not AvailabilityAnswer.objects.filter(option_id=so).exists()
    # alte Fassung → Konflikt
    resp = s["wart"].patch(
        f"{s['url']}polls/{data['id']}/",
        {"version": data["version"], "title": "Neu"},
        content_type=JSON,
    )
    assert resp.status_code == 409


def test_nachricht_und_erinnerung(spiel):
    s = spiel
    data = neue_abfrage(s)
    poll = AvailabilityPoll.objects.get(pk=data["id"])
    assert set(polls.recipients(poll, polls.ASK)) == {s["tom"].pk, s["mia"].pk}
    mail.outbox.clear()
    assert polls.send(poll.pk, polls.ASK) == 2
    assert all("Verfügbarkeit" in m.subject for m in mail.outbox)
    # Erinnerung frühestens 12 Stunden nach der Abfrage, nur an Spieler ohne Antwort
    resp = s["wart"].post(f"{s['url']}polls/{data['id']}/remind/")
    assert resp.status_code == 400
    with tenant_context(s["org"].pk):
        AvailabilityPoll.objects.filter(pk=poll.pk).update(
            sent_at=timezone.now() - datetime.timedelta(hours=13)
        )
        AvailabilityAnswer.objects.create(
            organization=s["org"],
            option=poll.options.first(),
            membership=s["mia"],
            answer="no",
        )
    out = ok(s["wart"].post(f"{s['url']}polls/{data['id']}/remind/"))
    assert out["reminded_at"] is not None and out["can_remind"] is False
    assert polls.recipients(poll, polls.REMIND) == [s["tom"].pk]


def test_spiel_aus_termin_uebernimmt_zusagen(spiel):
    s = spiel
    data = neue_abfrage(s)
    sa, so = (o["id"] for o in data["options"])
    tom_api, tom_url, _a = s["tom_p"]
    ok(
        tom_api.post(
            f"{tom_url}polls/{data['id']}/answers/",
            {"answers": {str(sa): "yes", str(so): "no"}},
            content_type=JSON,
        )
    )
    # Trainerin legt im Mitgliederbereich das Spiel zum Samstag an
    tr_api, tr_url, _a = s["trainerin_p"]
    match = ok(
        tr_api.post(
            f"{tr_url}polls/{data['id']}/match/",
            {"option": sa, "opponent": "SV Beispieldorf", "kind": "tournament"},
            content_type=JSON,
        )
    )
    assert match["starts_at"] == data["options"][0]["starts_at"]
    assert match["kind"] == "tournament"
    reply = MatchReply.objects.get(match_id=match["id"], membership=s["tom"])
    assert reply.answer == "yes"
    poll = ok(s["wart"].get(f"{s['url']}polls/{data['id']}/"))
    assert poll["closed"] is True and poll["match"] == match["id"]
    # Spieler legen keine Spiele an
    resp = tom_api.post(
        f"{tom_url}polls/{data['id']}/match/",
        {"option": so, "opponent": "X"},
        content_type=JSON,
    )
    assert resp.status_code == 403


def test_aufraeumen_auskunft_loeschen(spiel):
    s = spiel
    data = neue_abfrage(s)
    sa = data["options"][0]["id"]
    tom_api, tom_url, _a = s["tom_p"]
    ok(
        tom_api.post(
            f"{tom_url}polls/{data['id']}/answers/",
            {"answers": {str(sa): "yes"}},
            content_type=JSON,
        )
    )
    with tenant_context(s["org"].pk):
        teil = auskunft.teil(Anfrage(membership=s["tom"], org=s["org"], org_ids=[s["org"].pk]))
    assert "Hallenturnier" in teil["spiele.json"]
    # 90 Tage nach dem letzten Termin weg
    assert polls.purge() == 0
    assert polls.purge(timezone.now() + datetime.timedelta(days=102)) == 1
    with rls_bypass():
        assert not AvailabilityPoll.objects.filter(pk=data["id"]).exists()
    # Löschen durch die Verwaltung
    data = neue_abfrage(s)
    resp = s["wart"].delete(f"{s['url']}polls/{data['id']}/")
    assert resp.status_code == 204


def test_spiel_aus_abfrage_nur_einmal(spiel):
    """Sicherheitsprüfung 15.12.2026, N-3: aus einer Abfrage entsteht nur ein Spiel."""
    s = spiel
    data = neue_abfrage(s)
    sa, so = (o["id"] for o in data["options"])
    url = f"{s['url']}polls/{data['id']}/match/"
    ok(s["wart"].post(url, {"option": sa, "opponent": "SV Beispieldorf"}, content_type=JSON))
    resp = s["wart"].post(url, {"option": so, "opponent": "SV Beispieldorf"}, content_type=JSON)
    assert resp.status_code == 400 and "option" in resp.json(), resp.content
    with tenant_context(s["org"].pk):
        assert Match.objects.filter(team=s["team"]).count() == 1


def test_hoechstens_fuenf_abfragen_mit_nachricht_am_tag(spiel):
    """Sicherheitsprüfung 15.12.2026, N-3: Der Kader bekommt nicht beliebig viele Nachrichten."""
    s = spiel
    for _n in range(polls.MAX_SENT_PER_DAY):
        neue_abfrage(s)
    url = f"{s['url']}{s['team'].pk}/polls/"
    data = {"title": "Noch eine", "options": [{"starts_at": bald(days=12, hour=10)}]}
    resp = s["wart"].post(url, data, content_type=JSON)
    assert resp.status_code == 400 and "detail" in resp.json(), resp.content
    # ohne Nachricht geht es weiter
    out = ok(s["wart"].post(url, {**data, "notify": False}, content_type=JSON))
    assert out["sent_at"] is None


def test_trainer_vergangener_saison_aendert_nichts(spiel):
    """Sicherheitsprüfung 15.12.2026, N-2: Wer in einer abgelaufenen Saison Trainer war, liest
    dort weiter, ändert aber weder Abfragen noch Spiele."""
    s = spiel
    data = neue_abfrage(s)
    sa = data["options"][0]["id"]
    tr_api, tr_url, _a = s["trainerin_p"]
    match = ok(
        tr_api.post(
            f"{tr_url}{s['team'].pk}/matches/",
            {"starts_at": bald(days=5), "opponent": "SV Beispieldorf"},
            content_type=JSON,
        )
    )
    with tenant_context(s["org"].pk):
        s["team"].season_end = timezone.localdate() - datetime.timedelta(days=1)
        s["team"].save(update_fields=["season_end"])
    # lesen geht weiter, ohne Verwaltungsrechte
    assert ok(tr_api.get(f"{tr_url}matches/{match['id']}/"))["can_manage"] is False
    assert ok(tr_api.get(f"{tr_url}polls/{data['id']}/"))["can_manage"] is False
    for method, path, body in (
        ("patch", f"matches/{match['id']}/", {"opponent": "Anders"}),
        ("delete", f"matches/{match['id']}/", None),
        ("put", f"matches/{match['id']}/result/", {"clear": True}),
        ("put", f"matches/{match['id']}/squad/", {"squad": []}),
        ("patch", f"polls/{data['id']}/", {"title": "Anders"}),
        ("delete", f"polls/{data['id']}/", None),
        ("post", f"polls/{data['id']}/remind/", {}),
        ("post", f"polls/{data['id']}/match/", {"option": sa, "opponent": "X"}),
        (
            "post",
            f"polls/{data['id']}/answers/",
            {"membership": s["mia"].pk, "answers": {sa: "yes"}},
        ),
    ):
        resp = getattr(tr_api, method)(f"{tr_url}{path}", body, content_type=JSON)
        assert resp.status_code == 403, (method, path, resp.content)
    with tenant_context(s["org"].pk):
        assert Match.objects.filter(team=s["team"]).count() == 1
        assert AvailabilityPoll.objects.filter(pk=data["id"]).exists()
