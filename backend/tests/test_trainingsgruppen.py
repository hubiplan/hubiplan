"""Trainingsgruppen über eine Saison und Übungsleiterstunden (Lückenliste 06.12.2026, Punkt 3).

Erfundene Personen; Termine in einer erfundenen Saison 2030/31.
"""

import datetime

import pytest

from core.tenancy import tenant_context
from tests.vorrat.training import (
    JSON,
    ok,
    setup,  # noqa: F401
)
from training import groups, services
from training.models import GroupMember, SessionLeader, TrainingGroup, TrainingSession

pytestmark = pytest.mark.django_db


def mitglied(s, url, member, role):
    body = {"membership": member.pk, "role": role}
    return ok(s["chef"].post(url + "members/", body, content_type=JSON))


def termine(s, url, start, end):
    body = {"from": start, "to": end}
    return ok(s["chef"].post(url + "sessions/", body, content_type=JSON))


def gruppe(s, **extra):
    data = {
        "name": "Jugendtraining",
        "kind": "training",
        "weekday": 1,  # Dienstag
        "starts_at": "18:00",
        "ends_at": "19:30",
        "location": "Halle Musterweg",
        "season_start": "2030-09-01",
        "season_end": "2031-06-30",
        "hourly_rate": "15,00",
        **extra,
    }
    return ok(s["chef"].post(s["url"] + "groups/", data, content_type=JSON), 201)


def test_gruppe_anlegen_mitglieder_und_termine(setup):
    s = setup
    anna, bernd = s["people"]["Anna"], s["people"]["Bernd"]
    g = gruppe(s)
    assert g["hours"] == 1.5 and g["hourly_rate"] == "15.00"
    url = f"{s['url']}groups/{g['id']}/"
    names = {c["membership"] for c in g["candidates"]}
    assert {anna.pk, bernd.pk} <= names

    mitglied(s, url, anna, "member")
    data = mitglied(s, url, bernd, "leader")
    assert data["members_count"] == 1 and data["leaders_count"] == 1

    made = termine(s, url, "2030-09-01", "2030-09-30")
    # Dienstage im September 2030: 3., 10., 17., 24.
    assert made["created"] == 4
    with tenant_context(s["org"].pk):
        days = sorted(
            TrainingSession.objects.filter(group_id=g["id"]).values_list("date", flat=True)
        )
        assert days[0] == datetime.date(2030, 9, 3) and len(days) == 4
        first = TrainingSession.objects.get(group_id=g["id"], date=days[0])
        assert first.title == "Jugendtraining" and first.leader == "Bernd Muster"
        assert list(first.leaders.values_list("membership_id", flat=True)) == [bernd.pk]
    # Ein zweites Mal legt nichts doppelt an
    again = termine(s, url, "2030-09-01", "2030-10-07")
    assert again["created"] == 1 and again["sessions_count"] == 5

    # Anwesenheit: Teilnehmer der Gruppe stehen vorn und sind markiert
    detail = ok(s["chef"].get(f"{s['url']}{first.pk}/"))
    assert detail["group_name"] == "Jugendtraining"
    assert detail["attendance"][0]["membership"] == anna.pk
    assert detail["attendance"][0]["in_group"]
    assert detail["leaders"] == [{"membership": bernd.pk, "name": "Bernd Muster"}]


def test_uebungsleiterstunden(setup):
    s = setup
    bernd, carla = s["people"]["Bernd"], s["people"]["Carla"]
    g = gruppe(s)
    url = f"{s['url']}groups/{g['id']}/"
    mitglied(s, url, bernd, "leader")
    termine(s, url, "2030-09-01", "2030-09-30")
    with tenant_context(s["org"].pk):
        sessions = list(TrainingSession.objects.filter(group_id=g["id"]).order_by("date"))
    # Ein Termin fällt aus, bei einem übernimmt Carla zusätzlich
    ok(s["chef"].patch(f"{s['url']}{sessions[0].pk}/", {"cancelled": True}, content_type=JSON))
    changed = ok(
        s["chef"].patch(
            f"{s['url']}{sessions[1].pk}/",
            {"leaders": [bernd.pk, carla.pk]},
            content_type=JSON,
        )
    )
    assert {r["membership"] for r in changed["leaders"]} == {bernd.pk, carla.pk}

    hours = ok(s["leser"].get(s["url"] + "leader-hours/?von=2030-09-01&bis=2030-09-30"))
    rows = {r["membership"]: r for r in hours["people"]}
    assert rows[bernd.pk]["sessions"] == 3 and rows[bernd.pk]["hours"] == 4.5
    assert rows[bernd.pk]["amount"] == "67.50"
    assert rows[carla.pk]["sessions"] == 1 and rows[carla.pk]["amount"] == "22.50"
    assert hours["total_amount"] == "90.00" and hours["trainer_limit"] == "3300"

    # Ausgefallene Termine zählen auch in der Auswertung nicht
    report = ok(s["chef"].get(s["url"] + "report/?von=2030-09-01&bis=2030-09-30"))
    assert report["total_sessions"] == 3


def test_rechte_pruefungen_und_loeschen(setup):
    s = setup
    # Lesen ja, anlegen nein
    resp = s["leser"].post(
        s["url"] + "groups/",
        {"name": "X", "weekday": 1, "starts_at": "18:00", "ends_at": "19:00"},
        content_type=JSON,
    )
    assert resp.status_code == 403
    bad = s["chef"].post(
        s["url"] + "groups/",
        {
            "name": "Falsch",
            "weekday": 1,
            "starts_at": "19:00",
            "ends_at": "18:00",
            "season_start": "2030-09-01",
            "season_end": "2031-06-30",
        },
        content_type=JSON,
    )
    assert bad.status_code == 400 and "ends_at" in bad.json()
    g = gruppe(s)
    url = f"{s['url']}groups/{g['id']}/"
    # Versionsprüfung beim Ändern
    ok(s["chef"].patch(url, {"name": "Jugend A", "version": g["version"]}, content_type=JSON))
    stale = s["chef"].patch(url, {"name": "Jugend B", "version": g["version"]}, content_type=JSON)
    assert stale.status_code == 409
    # Das Ende vor dem Beginn
    wrong = s["chef"].post(
        url + "sessions/", {"from": "2030-10-01", "to": "2030-09-01"}, content_type=JSON
    )
    assert wrong.status_code == 400
    termine(s, url, "2030-09-01", "2030-09-10")
    resp = s["chef"].delete(url)
    assert resp.status_code == 204
    with tenant_context(s["org"].pk):
        # Trainings bleiben als Einzeltermine
        assert TrainingSession.objects.filter(title="Jugend A", group__isnull=True).count() == 2
        assert not TrainingGroup.objects.filter(pk=g["id"]).exists()


def test_abgelaufene_saison_nur_auf_wunsch(setup):
    s = setup
    old = gruppe(s, name="Vorjahr", season_start="2020-09-01", season_end="2021-06-30")
    new = gruppe(s)
    listing = ok(s["leser"].get(s["url"] + "groups/"))
    assert [x["id"] for x in listing["groups"]] == [new["id"]]
    assert not listing["can_edit"]
    everything = ok(s["leser"].get(s["url"] + "groups/?alle=1"))
    assert {x["id"] for x in everything["groups"]} == {old["id"], new["id"]}


def test_wochentage_und_grenzen():
    group = TrainingGroup(
        weekday=6,
        season_start=datetime.date(2030, 9, 1),
        season_end=datetime.date(2030, 9, 30),
        starts_at=datetime.time(10),
        ends_at=datetime.time(11, 15),
    )
    days = list(groups._weekly(group, datetime.date(2030, 1, 1), datetime.date(2031, 1, 1)))
    assert days == [datetime.date(2030, 9, d) for d in (1, 8, 15, 22, 29)]
    assert groups._hours(group) == 1.25
    assert groups._rate("12,5") == groups.Decimal("12.50")
    assert groups._rate("") is None


def test_mitglied_vergessen_entfernt_gruppe_und_leitung(setup):
    s = setup
    bernd = s["people"]["Bernd"]
    g = gruppe(s)
    url = f"{s['url']}groups/{g['id']}/"
    mitglied(s, url, bernd, "leader")
    termine(s, url, "2030-09-01", "2030-09-10")
    with tenant_context(s["org"].pk):
        services.forget_membership(bernd)
        assert not GroupMember.objects.filter(membership=bernd).exists()
        assert not SessionLeader.objects.filter(membership=bernd).exists()
