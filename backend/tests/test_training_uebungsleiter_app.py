"""Übungsleiter ohne Verwaltungsrecht leiten ihre Trainings im Mitgliederbereich und in der App
(Lückenliste 09.12.2026, Punkt 5). Erfundene Personen."""

import datetime

import pytest

from core.tenancy import tenant_context
from tests.vorrat.training import (
    JSON,
    ok,
    setup,  # noqa: F401
)
from training import services
from training.models import Attendance, TrainingSession

pytestmark = pytest.mark.django_db


def _gruppe_mit_leitung(s):
    on = services.today()
    group = ok(
        s["chef"].post(
            s["url"] + "groups/",
            {
                "name": "Jugendtraining",
                "kind": "training",
                "weekday": on.weekday(),
                "starts_at": "18:00",
                "ends_at": "19:30",
                "season_start": (on - datetime.timedelta(days=7)).isoformat(),
                "season_end": (on + datetime.timedelta(days=200)).isoformat(),
            },
            content_type=JSON,
        ),
        201,
    )
    url = f"{s['url']}groups/{group['id']}/"
    for name, role in (("Bernd", "leader"), ("Anna", "member")):
        body = {"membership": s["people"][name].pk, "role": role}
        ok(s["chef"].post(url + "members/", body, content_type=JSON))
    body = {"from": on.isoformat(), "to": (on + datetime.timedelta(days=14)).isoformat()}
    ok(s["chef"].post(url + "sessions/", body, content_type=JSON))
    return group


def test_uebungsleiter_fuehrt_anwesenheit_seiner_gruppe(setup):
    s = setup
    group = _gruppe_mit_leitung(s)
    client, url, _access, _user = s["portals"]["Bernd"]
    overview = ok(client.get(url))
    assert overview["targets"] == []
    assert overview["leads"] is True
    assert [g["name"] for g in overview["groups"]] == ["Jugendtraining"]
    assert overview["groups"][0]["next_date"] == services.today().isoformat()

    listed = ok(client.get(url + "manage/"))
    assert listed["targets"] == []
    assert listed["groups"][0]["id"] == group["id"]
    session_id = next(x["id"] for x in listed["sessions"] if x["date"] == str(services.today()))
    detail = ok(client.get(f"{url}manage/{session_id}/"))
    assert detail["can_edit"] is True
    anna = s["people"]["Anna"]
    body = {"membership": anna.pk, "present": True}
    ok(client.post(f"{url}manage/{session_id}/attendance/", body, content_type=JSON))
    ok(client.post(f"{url}manage/{session_id}/checkin/", {"open": True}, content_type=JSON))
    with tenant_context(s["org"].pk):
        assert Attendance.objects.filter(session_id=session_id, membership=anna).exists()
        assert TrainingSession.objects.get(pk=session_id).checkin_open

    # Ändern und Anlegen bleiben beim Recht training.edit
    r = client.patch(f"{url}manage/{session_id}/", {"title": "Anders"}, content_type=JSON)
    assert r.status_code == 403
    body = {"date": services.today().isoformat(), "title": "Extra", "kind": "practice"}
    r = client.post(url + "manage/", body, content_type=JSON, HTTP_IDEMPOTENCY_KEY="k-1")
    assert r.status_code == 403


def test_fremde_trainings_und_teilnehmer_ohne_leitung(setup):
    s = setup
    _gruppe_mit_leitung(s)
    other = ok(
        s["chef"].post(
            s["url"],
            {"date": services.today().isoformat(), "title": "Vorstand", "kind": "practice"},
            content_type=JSON,
        ),
        201,
    )
    client, url, _access, _user = s["portals"]["Bernd"]
    assert client.get(f"{url}manage/{other['id']}/").status_code == 404
    # Teilnehmerin der Gruppe leitet nichts
    client, url, _access, _user = s["portals"]["Anna"]
    overview = ok(client.get(url))
    assert overview["groups"] == [] and overview["leads"] is False
    assert client.get(url + "manage/").status_code == 403
