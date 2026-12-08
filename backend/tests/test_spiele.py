"""Mannschaften Stufe 2: Spiele mit Termin „nur Mannschaft“, Zu- und Absagen (auch durch
Erziehungsberechtigte), Nominierung, Spielberechtigung, Tabelle, Abfrage und Erinnerung.
Erfundene Personen.
"""

import datetime

import pytest
from django.core import mail
from django.utils import timezone

from core.tenancy import tenant_context
from events import services as event_services
from events.models import Event
from memberaccess.models import PortalAccess
from members.models import ContactPerson
from portal.member_views import portal_summary
from portal.start import _todo
from qualifications.models import Qualification, QualificationType
from teams import notify
from teams.models import Match, MatchReply, Team, TeamMember
from tests.factories import give_role, make_member, make_user

pytestmark = pytest.mark.django_db
JSON = "application/json"


def ok(resp, code=(200, 201)):
    assert resp.status_code in ((code,) if isinstance(code, int) else code), resp.content
    return resp.json() if resp.content else None


def bald(days=7, hour=15):
    day = timezone.localdate() + datetime.timedelta(days=days)
    return f"{day.isoformat()}T{hour:02d}:00"


@pytest.fixture
def spiel(orgs, api):
    org = orgs["a"]
    org.enabled_modules = sorted(
        {*org.enabled_modules, "events", "portal", "teams", "qualifications"}
    )
    org.member_portal_enabled = True
    org.save()
    wart = make_user("sportwart-spiele@example.org")
    give_role(wart, org, permissions=["teams.edit", "teams.view", "events.view"], name="Sportwart")
    trainerin = make_member(org, "Tanja", "Trainer", birth_date=datetime.date(1985, 3, 1))
    tom = make_member(org, "Tom", "Torwart", birth_date=datetime.date(2014, 5, 2))
    mia = make_member(org, "Mia", "Mitte", birth_date=datetime.date(2015, 8, 9))
    fremd = make_member(org, "Fritz", "Fremd", birth_date=datetime.date(1990, 1, 1))
    today = timezone.localdate()
    with tenant_context(org.pk):
        team = Team.objects.create(
            organization=org,
            name="D-Jugend",
            short_name="D1",
            season_start=today - datetime.timedelta(days=100),
            season_end=today + datetime.timedelta(days=200),
            min_players=2,
        )
        for m, role in ((trainerin, "coach"), (tom, "player"), (mia, "player")):
            TeamMember.objects.create(organization=org, team=team, membership=m, role=role)
        eltern = ContactPerson.objects.create(
            organization=org,
            membership=tom,
            first_name="Erika",
            last_name="Torwart",
            email="erika-spiele@example.org",
            is_guardian=True,
            receives_mail=True,
        )
    portal = {}
    for name, m, contact in (
        ("trainerin", trainerin, None),
        ("tom", tom, None),
        ("eltern", tom, eltern),
        ("fremd", fremd, None),
    ):
        user = make_user(f"{name}-spiele@example.org")
        access = PortalAccess.objects.create(
            organization=org, membership=m, user=user, contact_person=contact
        )
        portal[f"{name}_p"] = (api(user), f"/api/portal/{access.pk}/teams/", access)
    return {
        "org": org,
        "wart": api(wart),
        "wart_user": wart,
        "url": f"/api/orgs/{org.pk}/teams/",
        "team": team,
        "trainerin": trainerin,
        "tom": tom,
        "mia": mia,
        "fremd": fremd,
        **portal,
    }


def neues_spiel(s, **extra):
    data = {
        "opponent": "TV Beispielhausen",
        "venue": "home",
        "starts_at": bald(),
        "location": "Sporthalle Musterstadt",
        "meeting_at": "14:15",
        "meeting_point": "Halleneingang",
        **extra,
    }
    return ok(s["wart"].post(f"{s['url']}{s['team'].pk}/matches/", data, content_type=JSON))


def sicht(s, membership):
    return event_services.member_viewer(s["org"], [], membership.pk).events()


def test_spiel_mit_termin_nur_mannschaft(spiel):
    s = spiel
    data = neues_spiel(s)
    assert data["title"] == "D1 – TV Beispielhausen" and data["meeting_at"] == "14:15"
    event = Event.objects.get(pk=data["event"])
    assert event.visibility == Event.Visibility.TEAM and event.managed_by == "teams"
    assert event.ends_at - event.starts_at == datetime.timedelta(minutes=120)
    # Kader sieht den Termin im Kalender, wer nicht im Kader steht, nicht
    with tenant_context(s["org"].pk):
        assert list(sicht(s, s["tom"]).values_list("pk", flat=True)) == [event.pk]
        assert not sicht(s, s["fremd"]).exists()
        # Verwaltung: wer Mannschaften sehen darf, sieht ihn, ändern geht nur am Spiel
        viewer = event_services.org_viewer(s["wart_user"], s["org"], {"teams.view", "events.view"})
        assert viewer.events().filter(pk=event.pk).exists()
        assert not viewer.can_edit(event)
    # Auswärts dreht den Titel; „für alle Mitglieder sichtbar“ macht den Termin zum Mitgliedertermin
    ok(
        s["wart"].patch(
            f"{s['url']}matches/{data['id']}/",
            {"venue": "away", "version": data["version"]},
            content_type=JSON,
        )
    )
    ok(s["wart"].patch(f"{s['url']}{s['team'].pk}/", {"matches_public": True}, content_type=JSON))
    event.refresh_from_db()
    assert event.title == "TV Beispielhausen – D1"
    assert event.visibility == Event.Visibility.MEMBERS
    # Im Kalender lässt sich „nur Mannschaft“ nicht wählen
    resp = s["wart"].post(
        f"/api/orgs/{s['org'].pk}/events/",
        {
            "title": "Versuch",
            "starts_at": bald() + ":00+01:00",
            "ends_at": bald(hour=17) + ":00+01:00",
            "visibility": "team",
        },
        content_type=JSON,
    )
    assert resp.status_code in (400, 403)


def test_zusagen_durch_spieler_eltern_und_trainer(spiel):
    s = spiel
    data = neues_spiel(s)
    api_tom, url_tom, _a = s["tom_p"]
    api_eltern, url_eltern, _b = s["eltern_p"]
    api_trainer, url_trainer, _c = s["trainerin_p"]
    teams = ok(api_eltern.get(url_eltern))
    assert teams["guardian"] is True and teams["teams"][0]["can_manage"] is False
    assert teams["teams"][0]["next_matches"][0]["id"] == data["id"]
    out = ok(
        api_eltern.post(
            f"{url_eltern}matches/{data['id']}/reply/",
            {"answer": "yes", "note": "kommt direkt von der Schule"},
            content_type=JSON,
        )
    )
    assert out["my_reply"]["by"] == "guardian"
    reply = MatchReply.objects.get(match_id=data["id"], membership=s["tom"])
    assert reply.answer == "yes" and reply.by == "guardian"
    # Spieler sehen Antworten ohne Bemerkung, Trainer mit
    seen = ok(api_tom.get(f"{url_tom}matches/{data['id']}/"))
    tom_row = next(r for r in seen["replies"] if r["membership"] == s["tom"].pk)
    assert tom_row["answer"] == "yes" and "note" not in tom_row
    staff = ok(api_trainer.get(f"{url_trainer}matches/{data['id']}/"))
    tom_row = next(r for r in staff["replies"] if r["membership"] == s["tom"].pk)
    assert tom_row["note"] == "kommt direkt von der Schule"
    # Trainerin trägt für Mia ein; Ampel grün bei zwei Zusagen
    out = ok(
        api_trainer.post(
            f"{url_trainer}matches/{data['id']}/reply/",
            {"answer": "yes", "membership": s["mia"].pk},
            content_type=JSON,
        )
    )
    assert out["summary"] == {
        "yes": 2,
        "maybe": 0,
        "no": 0,
        "open": 0,
        "players": 2,
        "min_players": 2,
        "light": "green",
    }
    # Spieler dürfen nicht für andere antworten, Eltern keinen Kader pflegen
    resp = api_tom.post(
        f"{url_tom}matches/{data['id']}/reply/",
        {"answer": "no", "membership": s["mia"].pk},
        content_type=JSON,
    )
    assert resp.status_code == 403
    resp = api_eltern.put(
        f"{url_eltern}matches/{data['id']}/squad/", {"squad": []}, content_type=JSON
    )
    assert resp.status_code == 403
    # Wer nicht im Kader steht, sieht das Spiel nicht
    api_fremd, url_fremd, _d = s["fremd_p"]
    assert api_fremd.get(f"{url_fremd}matches/{data['id']}/").status_code == 404


def test_keine_antwort_nach_anpfiff_oder_absage(spiel):
    s = spiel
    data = neues_spiel(s)
    ok(
        s["wart"].patch(
            f"{s['url']}matches/{data['id']}/", {"status": "cancelled"}, content_type=JSON
        )
    )
    assert Event.objects.get(pk=data["event"]).is_cancelled
    api_tom, url_tom, _a = s["tom_p"]
    resp = api_tom.post(
        f"{url_tom}matches/{data['id']}/reply/", {"answer": "yes"}, content_type=JSON
    )
    assert resp.status_code == 400


def test_aufstellung_mit_hinweis_spielerpass(
    spiel, django_capture_on_commit_callbacks, monkeypatch
):
    s = spiel
    org = s["org"]
    with tenant_context(org.pk):
        pass_kind = QualificationType.objects.create(organization=org, name="Spielerpass")
        Qualification.objects.create(
            organization=org,
            person=s["tom"].person,
            kind=pass_kind,
            acquired_on=timezone.localdate() - datetime.timedelta(days=30),
        )
    ok(
        s["wart"].patch(
            f"{s['url']}{s['team'].pk}/", {"pass_kind": pass_kind.pk}, content_type=JSON
        )
    )
    data = neues_spiel(s)
    assert data["pass_missing"] == [s["mia"].pk]
    api_trainer, url_trainer, _c = s["trainerin_p"]
    out = ok(
        api_trainer.put(
            f"{url_trainer}matches/{data['id']}/squad/",
            {
                "squad": [
                    {"membership": s["tom"].pk, "starting": True, "number": "1"},
                    {"membership": s["mia"].pk, "status": "reserve", "starting": True},
                ]
            },
            content_type=JSON,
        )
    )
    assert [(r["status"], r["starting"]) for r in out["squad"]] == [
        ("nominated", True),
        ("reserve", False),
    ]
    # vor der Bekanntgabe sieht der Kader die Aufstellung nicht
    api_tom, url_tom, _a = s["tom_p"]
    assert ok(api_tom.get(f"{url_tom}matches/{data['id']}/"))["squad"] == []
    # Nominiert wird nur aus dem Kader
    resp = api_trainer.put(
        f"{url_trainer}matches/{data['id']}/squad/",
        {"squad": [{"membership": s["fremd"].pk}]},
        content_type=JSON,
    )
    assert resp.status_code == 400
    mail.outbox.clear()
    monkeypatch.setattr(
        "teams.tasks.send_match_notice.delay", lambda pk, kind: notify.send(pk, kind)
    )
    with django_capture_on_commit_callbacks(execute=True):
        ok(api_trainer.post(f"{url_trainer}matches/{data['id']}/squad/publish/"))
    assert len(ok(api_tom.get(f"{url_tom}matches/{data['id']}/"))["squad"]) == 2
    # Ohne App per Mail: Tom und seine Eltern (minderjährig), Mia
    to = sorted(a for m in mail.outbox for a in m.to)
    assert "erika-spiele@example.org" in to
    assert all("Aufstellung" in m.subject for m in mail.outbox)


def test_abfrage_und_erinnerung(spiel):
    s = spiel
    data = neues_spiel(s, starts_at=bald(days=1, hour=18))
    now = timezone.now()
    assert (data["id"], notify.ASK) in notify.due(now)
    mail.outbox.clear()
    notify.send_due(now)
    match = Match.objects.get(pk=data["id"])
    assert match.asked_at is not None
    assert len(mail.outbox) >= 2
    # Offene Abfrage zählt im Mitgliederbereich
    _api, _url, access = s["tom_p"]
    summary = portal_summary(access)
    assert summary["teams_enabled"] is True and summary["teams_open"] == 1
    assert [r["target"] for r in _todo(access, 0)] == ["teams"]
    # Erinnerung nur an Spieler ohne Antwort, frühestens 12 Stunden nach der Abfrage
    MatchReply.objects.create(organization=s["org"], match=match, membership=s["mia"], answer="no")
    later = now + datetime.timedelta(hours=13)
    assert notify.due(later) == [(match.pk, notify.REMIND)]
    assert notify.recipients(match, notify.REMIND) == [s["tom"].pk]


def test_spiele_aus_tabelle(spiel):
    s = spiel
    day = timezone.localdate() + datetime.timedelta(days=20)
    text = (
        "Datum;Uhrzeit;Gegner;Heim/Auswärts;Ort;Art;Spielnummer\n"
        f"{day:%d.%m.%Y};11:00;SG Musterdorf;A;Halle Musterdorf;Pokal;4711\n"
        f"{day + datetime.timedelta(days=7):%d.%m.%Y};15:30;TSV Beispiel;H;;Liga;\n"
    )
    out = ok(
        s["wart"].post(
            f"{s['url']}{s['team'].pk}/matches/import/", {"text": text}, content_type=JSON
        )
    )
    assert out["created"] == 2
    first = Match.objects.order_by("event__starts_at").first()
    assert (first.opponent, first.venue, first.kind, first.number) == (
        "SG Musterdorf",
        "away",
        "cup",
        "4711",
    )
    resp = s["wart"].post(
        f"{s['url']}{s['team'].pk}/matches/import/",
        {"text": "Datum;Gegner\nkein Datum;TV X\n"},
        content_type=JSON,
    )
    assert resp.status_code == 400 and "Zeile 2" in str(resp.json())


def test_mannschaft_loeschen_loescht_termine(spiel):
    s = spiel
    data = neues_spiel(s)
    ok(s["wart"].delete(f"{s['url']}{s['team'].pk}/"), 204)
    assert not Event.objects.filter(pk=data["event"]).exists()
