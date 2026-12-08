"""Mannschaften Stufe 3: Spielplan aus dem Kalenderlink des Verbands (teams/feed.py).

Alle Kalender sind erfunden; der Abruf nach außen ist ersetzt (``events.external._get``).
"""

import datetime

import pytest
from django.utils import timezone

from audit.models import AuditEntry as AuditLog
from core.tenancy import tenant_context
from events import external
from teams import feed
from teams.models import Match, MatchChange, Team
from tests.vorrat.spiele import JSON, ok, spiel  # noqa: F401 – Fixture

pytestmark = pytest.mark.django_db

LINK = "https://kalender.example.org/mannschaft/d1.ics"


def stamp(days: int, hour: int = 15) -> str:
    day = timezone.localdate() + datetime.timedelta(days=days)
    return f"{day:%Y%m%d}T{hour:02d}0000"


def ics(*events: str) -> bytes:
    body = "\r\n".join(events)
    return (
        "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Beispiel//Spielplan//DE\r\n"
        f"{body}\r\nEND:VCALENDAR\r\n"
    ).encode()


def vevent(uid: str, summary: str, start: str, *, location="", description="", status=""):
    lines = [
        "BEGIN:VEVENT",
        f"UID:{uid}",
        f"SUMMARY:{summary}",
        f"DTSTART;TZID=Europe/Berlin:{start}",
        f"LOCATION:{location}",
        f"DESCRIPTION:{description}",
    ]
    if status:
        lines.append(f"STATUS:{status}")
    lines.append("END:VEVENT")
    return "\r\n".join(lines)


@pytest.fixture
def kalender(monkeypatch):
    state = {"body": ics(), "calls": []}

    def fake_get(url, headers, max_body):
        state["calls"].append(url)
        return 200, state["body"]

    monkeypatch.setattr(external, "_get", fake_get)
    return state


@pytest.fixture
def verband(spiel, kalender, monkeypatch):
    s = spiel
    sent = []
    monkeypatch.setattr("teams.notify.later", lambda match, kind: sent.append((match.pk, kind)))
    ok(
        s["wart"].patch(
            f"{s['url']}{s['team'].pk}/",
            {"feed_url": "webcal://kalender.example.org/mannschaft/d1.ics"},
            content_type=JSON,
        )
    )
    return {**s, "kal": kalender, "sent": sent}


def test_leser_erkennt_heim_gast_und_spielnummer():
    names = ["D-Jugend", "D1", "SV Musterstadt 1920 e.V."]
    r = feed.read_item("SV Musterstadt - TV Beispielhausen", "Spielnummer: 123456", names)
    assert (r.opponent, r.venue, r.kind, r.number) == (
        "TV Beispielhausen",
        "home",
        "league",
        "123456",
    )
    r = feed.read_item("D-Jugend: FC Beispiel – SV Musterstadt 2:1", "", names)
    assert (r.opponent, r.venue) == ("FC Beispiel", "away")
    r = feed.read_item("Kreispokal: TSV Muster gegen SV Musterstadt", "", names)
    assert (r.opponent, r.venue, r.kind) == ("TSV Muster", "away", "cup")
    r = feed.read_item("HSG Erfunden - TuS Ausgedacht (Hallenturnier)", "", names)
    assert r.venue == "neutral" and r.kind == "tournament"
    assert r.opponent == "HSG Erfunden - TuS Ausgedacht"
    r = feed.read_item("Freundschaftsspiel SV Musterstadt vs. FC Probe", "Sp.-Nr. 9-17", names)
    assert r.kind == "friendly" and r.number == "9-17"


def test_link_verschluesselt_und_nie_zurueckgegeben(verband):
    s = verband
    team = Team.objects.get(pk=s["team"].pk)
    assert team.feed_url and "example.org" not in team.feed_url
    assert feed.url_of(team) == "https://kalender.example.org/mannschaft/d1.ics"
    data = ok(s["wart"].get(f"{s['url']}{team.pk}/"))
    assert data["feed"] == {"set": True, "portal": "auto", "synced_at": None, "error": ""}
    assert "example.org" not in str(data)
    # Ins Protokoll kommt nur, dass sich der Link geändert hat
    with tenant_context(s["org"].pk):
        logs = AuditLog.objects.filter(object_id=str(team.pk)).values_list("changes", flat=True)
    assert "example.org" not in str(list(logs))
    bad = s["wart"].patch(
        f"{s['url']}{team.pk}/", {"feed_url": "http://intern/kal"}, content_type=JSON
    )
    assert bad.status_code == 400


def test_abruf_legt_spiele_an_und_meldet_verlegung(verband):
    s = verband
    team = s["team"]
    s["kal"]["body"] = ics(
        vevent("a1", "D1 - TV Beispielhausen", stamp(10), location="Sportpark Musterstadt"),
        vevent("a2", "FC Probe - D1", stamp(17, 11), description="Spielnummer 4711"),
        vevent("alt", "D1 - SC Vorbei", stamp(-5)),
    )
    result = ok(s["wart"].post(f"{s['url']}{team.pk}/feed/", {}, content_type=JSON))
    assert result == {"created": 2, "changed": 0, "gone": 0}
    assert s["kal"]["calls"] == ["https://kalender.example.org/mannschaft/d1.ics"]
    with tenant_context(s["org"].pk):
        heim, aus = Match.objects.filter(team=team).order_by("event__starts_at")
        assert (heim.opponent, heim.venue, heim.event.location) == (
            "TV Beispielhausen",
            "home",
            "Sportpark Musterstadt",
        )
        assert (aus.opponent, aus.venue, aus.number) == ("FC Probe", "away", "4711")
        assert heim.changes.get().kind == MatchChange.Kind.NEW
        # Abfrage lief schon: eine Verlegung geht an den Kader
        heim.asked_at = timezone.now()
        heim.meeting_point = "Kabine 2"
        heim.save()
    Team.objects.filter(pk=team.pk).update(feed_synced_at=None)
    s["kal"]["body"] = ics(
        vevent("a1", "D1 - TV Beispielhausen", stamp(11), location="Sportpark Musterstadt"),
    )
    result = ok(s["wart"].post(f"{s['url']}{team.pk}/feed/", {}, content_type=JSON))
    assert result == {"created": 0, "changed": 1, "gone": 1}
    with tenant_context(s["org"].pk):
        heim.refresh_from_db()
        assert heim.meeting_point == "Kabine 2"  # Eigenes bleibt
        assert timezone.localdate(heim.event.starts_at) == timezone.localdate() + (
            datetime.timedelta(days=11)
        )
        assert [c.kind for c in heim.changes.all()] == ["time", "new"]
        assert aus.changes.filter(kind="gone").exists()
        assert Match.objects.filter(pk=aus.pk).exists()  # nicht gelöscht
    assert s["sent"] == [(heim.pk, "change")]
    detail = ok(s["wart"].get(f"{s['url']}matches/{heim.pk}/"))
    assert detail["from_feed"] is True and detail["changes"][0]["kind"] == "time"
    # Absage vom Verband
    Team.objects.filter(pk=team.pk).update(feed_synced_at=None)
    s["kal"]["body"] = ics(
        vevent("a1", "D1 - TV Beispielhausen", stamp(11), status="CANCELLED"),
    )
    ok(s["wart"].post(f"{s['url']}{team.pk}/feed/", {}, content_type=JSON))
    with tenant_context(s["org"].pk):
        heim.refresh_from_db()
        assert heim.status == "cancelled" and heim.event.is_cancelled
    assert s["sent"][-1] == (heim.pk, "cancel")


def test_fehler_und_wartezeit(verband, monkeypatch):
    s = verband
    team = s["team"]

    def kaputt(url, headers, max_body):
        return 404, b""

    monkeypatch.setattr(external, "_get", kaputt)
    resp = s["wart"].post(f"{s['url']}{team.pk}/feed/", {}, content_type=JSON)
    assert resp.status_code == 400 and "404" in str(resp.json()["feed_url"])
    team.refresh_from_db()
    assert "404" in team.feed_error
    # Gleich noch einmal: erst nach einer Minute
    again = s["wart"].post(f"{s['url']}{team.pk}/feed/", {}, content_type=JSON)
    assert again.status_code == 400 and "Moment" in str(again.json()["feed_url"])


def test_regelmaessiger_lauf_und_trainer(verband):
    s = verband
    s["kal"]["body"] = ics(vevent("b1", "D1 - TV Beispielhausen", stamp(5)))
    assert feed.sync_all() == 1
    # Trainer rufen im Mitgliederbereich ab, Spieler nicht
    api, url, _access = s["trainerin_p"]
    Team.objects.filter(pk=s["team"].pk).update(feed_synced_at=None)
    assert ok(api.post(f"{url}{s['team'].pk}/feed/", {}, content_type=JSON))["created"] == 0
    api, url, _access = s["tom_p"]
    assert api.post(f"{url}{s['team'].pk}/feed/", {}, content_type=JSON).status_code in (
        403,
        404,
    )
