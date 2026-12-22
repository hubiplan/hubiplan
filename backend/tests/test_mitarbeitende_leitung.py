"""Leitung durch Mitarbeitende ohne Mitgliedschaft: Trainingsgruppen, Mannschaften, Kurse und
Helferschichten (docs/mitarbeitende.md, Etappe 3). Erfundene Personen."""

from __future__ import annotations

import datetime

import pytest
from django.core import mail
from django.db import IntegrityError, transaction
from django.test import Client
from django.utils import timezone

from access import staff
from access.models import Employment
from accounts.deletion import with_access
from core.tenancy import rls_bypass, tenant_context
from datatransfer.tables import dump_rows
from devices.access import manages_in_app, may_connect
from devices.admin_api import admin_units
from events.models import Event
from helpers import notify
from helpers.models import HelperPlan, ShiftAssignment
from memberaccess.models import PortalAccess
from privacy import auskunft, vertraulichkeit
from registrations.models import (
    CourseLeader,
    Participant,
    PriceOption,
    Registration,
    RegistrationSetup,
)
from teams.models import TeamMember
from tests.factories import give_role, make_member, make_user
from tests.vorrat.app_devices import APP, app, pair, pairing_code
from tests.vorrat.app_verwaltung_b4 import _private, unlocked  # noqa: F401
from training.models import GroupMember, SessionLeader, TrainingSession

pytestmark = pytest.mark.django_db
JSON = "application/json"
MODULES = {"staff", "training", "teams", "helpers", "events", "registrations", "portal"}


def ok(resp, code=(200, 201)):
    assert resp.status_code in ((code,) if isinstance(code, int) else code), resp.content
    return resp.json() if resp.content else None


def tag(offset: int) -> datetime.date:
    return timezone.localdate() + datetime.timedelta(days=offset)


@pytest.fixture
def v(orgs, api):
    org = orgs["a"]
    org.enabled_modules = sorted({*org.enabled_modules, *MODULES})
    org.member_portal_enabled = True
    org.save()
    chef = make_user("leitung-chef@example.org")
    rights = ["training", "teams", "helpers", "events", "registrations"]
    give_role(chef, org, permissions=[f"{r}.edit" for r in rights], name="Sportwart")
    user = make_user("trainerin-honorar@example.org")
    with rls_bypass():
        petra = Employment.objects.create(
            organization=org,
            user=user,
            first_name="Petra",
            last_name="Beispiel",
            activity="Übungsleiterin",
            kind=Employment.Kind.FEE,
            valid_from=tag(-100),
        )
        fremd = Employment.objects.create(
            organization=orgs["b"],
            user=make_user("fremd-honorar@example.org"),
            first_name="Franz",
            last_name="Fremd",
            activity="Trainer",
            valid_from=tag(-100),
        )
    return {
        "org": org,
        "chef": api(chef),
        "chef_user": chef,
        "user": user,
        "petra": api(user),
        "staff": petra,
        "fremd": fremd,
        "anna": make_member(org, "Anna", "Muster", birth_date=datetime.date(2012, 5, 1)),
        "bernd": make_member(org, "Bernd", "Muster", birth_date=datetime.date(1980, 5, 1)),
        "base": f"/api/leading/{petra.pk}/",
        "api": f"/api/orgs/{org.pk}/",
    }


def gruppe(v) -> dict:
    url = v["api"] + "training/groups/"
    g = ok(
        v["chef"].post(
            url,
            {
                "name": "Rückenkurs",
                "weekday": tag(0).weekday(),
                "starts_at": "18:00",
                "ends_at": "19:30",
                "season_start": tag(-14).isoformat(),
                "season_end": tag(60).isoformat(),
                "hourly_rate": "20,00",
            },
            content_type=JSON,
        )
    )
    return g


def leiten(v, g, employment, role="leader"):
    return v["chef"].post(
        f"{v['api']}training/groups/{g['id']}/members/",
        {"employment": employment.pk, "role": role},
        content_type=JSON,
    )


def erzeugen(v, g, start=-14, end=0):
    body = {"from": tag(start).isoformat(), "to": tag(end).isoformat()}
    return ok(
        v["chef"].post(f"{v['api']}training/groups/{g['id']}/sessions/", body, content_type=JSON)
    )


def test_gruppe_leiten_anwesenheit_und_stunden(v):
    g = gruppe(v)
    assert [s["name"] for s in g["staff_candidates"]] == ["Petra Beispiel"]
    # Nur leiten, nicht teilnehmen; Beschäftigte anderer Vereine nie
    assert leiten(v, g, v["staff"], "member").status_code == 400
    assert leiten(v, g, v["fremd"]).status_code == 400
    # Ohne Zuordnung gibt es nichts zu sehen
    assert v["petra"].get(v["base"] + "training/manage/").status_code == 403

    data = ok(leiten(v, g, v["staff"]))
    assert data["leaders_count"] == 1 and data["members"] == []
    assert data["staff_leaders"][0]["employment"] == v["staff"].pk
    assert erzeugen(v, g)["created"] == 3

    # Eigene Trainings, sonst nichts
    liste = ok(v["petra"].get(v["base"] + "training/manage/"))
    assert len(liste["sessions"]) == 3 and liste["targets"] == []
    assert [x["name"] for x in liste["groups"]] == ["Rückenkurs"]
    training = liste["sessions"][0]
    url = f"{v['base']}training/manage/{training['id']}/"
    detail = ok(
        v["petra"].post(url + "attendance/", {"membership": v["anna"].pk}, content_type=JSON)
    )
    assert [a["name"] for a in detail["attendance"] if a["present"]] == ["Anna Muster"]
    # Ändern oder anlegen bleibt beim Recht der Verwaltung
    assert v["petra"].patch(url, {"title": "X"}, content_type=JSON).status_code == 403
    assert v["petra"].get(v["api"] + "training/").status_code in (403, 404)

    stunden = ok(
        v["chef"].get(
            f"{v['api']}training/leader-hours/?von={tag(-20).isoformat()}&bis={tag(1).isoformat()}"
        )
    )
    zeile = stunden["people"][0]
    assert zeile["employment"] == v["staff"].pk and zeile["membership"] is None
    assert zeile["hours"] == 4.5 and zeile["amount"] == "90.00"


def test_fremdes_konto_und_ende_der_beschaeftigung(v, api):
    g = gruppe(v)
    ok(leiten(v, g, v["staff"]))
    erzeugen(v, g)
    url = v["base"] + "training/manage/"
    assert api(v["fremd"].user).get(url).status_code == 404
    assert Client().get(url).status_code in (401, 403)
    with rls_bypass():
        Employment.objects.filter(pk=v["staff"].pk).update(valid_until=tag(-1))
    assert v["petra"].get(url).status_code == 404
    # Die Einträge bleiben für den Nachweis, neue Trainings haben die Leitung nicht mehr
    erzeugen(v, g, 1, 14)
    with tenant_context(v["org"].pk):
        assert SessionLeader.objects.filter(employment=v["staff"]).count() == 3
        assert TrainingSession.objects.filter(group_id=g["id"]).count() == 5
        assert GroupMember.objects.filter(employment=v["staff"]).exists()


def test_ohne_modul_kein_zugang(v):
    g = gruppe(v)
    ok(leiten(v, g, v["staff"]))
    v["org"].enabled_modules = [m for m in v["org"].enabled_modules if m != "staff"]
    v["org"].save()
    assert v["petra"].get(v["base"] + "training/manage/").status_code == 404
    assert ok(v["petra"].get("/api/me/contexts/"))["leading"] == []


def test_leitung_eines_trainings(v):
    g = gruppe(v)
    erzeugen(v, g, 0, 0)
    with tenant_context(v["org"].pk):
        training = TrainingSession.objects.get(group_id=g["id"])
    url = f"{v['api']}training/{training.pk}/"
    body = {"leaders": [v["bernd"].pk], "staff_leaders": [v["staff"].pk]}
    data = ok(v["chef"].patch(url, body, content_type=JSON))
    assert [x["name"] for x in data["leaders"]] == ["Bernd Muster"]
    assert [x["name"] for x in data["staff_leaders"]] == ["Petra Beispiel"]
    assert ok(v["petra"].get(v["base"] + "training/manage/"))["sessions"][0]["id"] == training.pk
    # Nur die Mitglieder ändern lässt die Mitarbeitenden stehen
    data = ok(v["chef"].patch(url, {"leaders": []}, content_type=JSON))
    assert data["leaders"] == [] and len(data["staff_leaders"]) == 1
    fremd = {"staff_leaders": [v["fremd"].pk]}
    assert v["chef"].patch(url, fremd, content_type=JSON).status_code == 400


def test_mannschaft_trainieren(v):
    team = ok(
        v["chef"].post(
            v["api"] + "teams/",
            {
                "name": "D-Jugend",
                "sport": "Handball",
                "season_start": tag(-60).isoformat(),
                "season_end": tag(200).isoformat(),
            },
            content_type=JSON,
        )
    )
    members = f"{v['api']}teams/{team['id']}/members/"
    gefunden = ok(v["chef"].get(f"{v['api']}teams/{team['id']}/candidates/?q=petra"))
    assert gefunden["staff"][0]["employment"] == v["staff"].pk
    spielerin = {"employment": v["staff"].pk, "role": "player"}
    assert v["chef"].post(members, spielerin, content_type=JSON).status_code == 400
    ok(v["chef"].post(members, {"membership": v["anna"].pk}, content_type=JSON))
    data = ok(v["chef"].post(members, {**spielerin, "role": "coach"}, content_type=JSON))
    assert data["coaches"] == ["Petra Beispiel"] and data["players_count"] == 1

    eigene = ok(v["petra"].get(v["base"] + "teams/"))["teams"]
    assert len(eigene) == 1 and eigene[0]["can_manage"]
    zeilen = {m["name"]: m for m in eigene[0]["members"]}
    # Ausgelieferte Apps brauchen bei „membership“ eine Zahl
    assert zeilen["Petra Beispiel"]["membership"] == 0 and zeilen["Petra Beispiel"]["me"]
    assert not zeilen["Anna Muster"]["me"]

    spiele = f"{v['base']}teams/{team['id']}/matches/"
    anpfiff = timezone.now() + datetime.timedelta(days=5)
    spiel = ok(
        v["petra"].post(
            spiele,
            {"opponent": "SC Nachbarort", "starts_at": anpfiff.isoformat()},
            content_type=JSON,
        )
    )
    assert spiel["can_manage"]
    # Trainerin ohne Mitgliedschaft antwortet für andere, nie für sich
    antwort = f"{v['base']}teams/matches/{spiel['id']}/reply/"
    assert v["petra"].post(antwort, {"answer": "yes"}, content_type=JSON).status_code == 403
    data = ok(
        v["petra"].post(antwort, {"membership": v["anna"].pk, "answer": "yes"}, content_type=JSON)
    )
    assert [r["name"] for r in data["replies"]] == ["Anna Muster"]
    # Sich selbst austragen geht nicht
    eigene_zeile = f"{v['base']}teams/{team['id']}/members/{zeilen['Petra Beispiel']['id']}/"
    assert v["petra"].delete(eigene_zeile).status_code == 403


def test_helferschicht_mit_erinnerung(v):
    h = v["api"] + "helpers/"
    plan = ok(v["chef"].post(h, {"title": "Sommerfest", "remind_days": 2}, content_type=JSON))
    dienst = ok(v["chef"].post(f"{h}{plan['id']}/duties/", {"name": "Theke"}, content_type=JSON))
    schichten = ok(
        v["chef"].post(
            f"{h}duties/{dienst['id']}/shifts/",
            {"day": tag(1).isoformat(), "quick": "14-18, 17-22", "needed": 2},
            content_type=JSON,
        )
    )
    suche = ok(v["chef"].get(h + "members/?suche=petra&mitarbeitende=1"))
    assert suche["staff"][0]["employment"] == v["staff"].pk
    body = {"employment": v["staff"].pk}
    zeile = ok(
        v["chef"].post(f"{h}shifts/{schichten[0]['id']}/assignments/", body, content_type=JSON)
    )
    assert zeile["name"] == "Petra Beispiel" and not zeile["external"]
    zweite = v["chef"].post(f"{h}shifts/{schichten[1]['id']}/assignments/", body, content_type=JSON)
    assert zweite.status_code == 400 and zweite.json()["warnings"] == ["overlap"]
    assert v["petra"].get(v["base"] + "helpers/").json() == {"mine": []}
    with rls_bypass():
        HelperPlan.objects.filter(pk=plan["id"]).update(status=HelperPlan.Status.PUBLISHED)
    assert ok(v["petra"].get(v["base"] + "helpers/"))["mine"][0]["duty"] == "Theke"

    mail.outbox.clear()
    assert notify.send_reminders(timezone.now()) == 1
    assert mail.outbox[0].to == ["trainerin-honorar@example.org"]
    assert "/leitung" in mail.outbox[0].body


@pytest.fixture
def kurs(v):
    beginn = timezone.now().replace(microsecond=0) - datetime.timedelta(days=7)
    with tenant_context(v["org"].pk):
        event = Event.objects.create(
            organization=v["org"],
            title="Yoga am Abend",
            starts_at=beginn,
            ends_at=beginn + datetime.timedelta(hours=1),
            repeat="weekly",
            repeat_until=tag(30),
        )
        setup = RegistrationSetup.objects.create(
            organization=v["org"], event=event, closes_at=beginn
        )
        preis = PriceOption.objects.create(organization=v["org"], setup=setup, name="Teilnahme")
        reg = Registration.objects.create(
            organization=v["org"],
            setup=setup,
            year=beginn.year,
            number=1,
            name="Gerd Gast",
            email="gast@example.org",
        )
        teilnehmer = Participant.objects.create(
            organization=v["org"], registration=reg, name="Gerd Gast", amount=0, price=preis
        )
    return {"event": event, "setup": setup, "person": teilnehmer}


def test_kursleitung_mitarbeitende_und_mitglied(v, kurs, api):
    url = f"{v['api']}events/{kurs['event'].pk}/registration/course/"
    assert v["petra"].get(v["base"] + "courses/").json() == {"courses": []}
    fremd = {"members": [], "staff": [v["fremd"].pk]}
    assert v["chef"].put(url + "leaders/", fremd, content_type=JSON).status_code == 400
    wahl = ok(v["chef"].get(url + "leaders/?q=bernd"))
    assert wahl["members"][0]["membership"] == v["bernd"].pk
    body = {"members": [v["bernd"].pk], "staff": [v["staff"].pk]}
    data = ok(v["chef"].put(url + "leaders/", body, content_type=JSON))
    assert [x["name"] for x in data["leaders"]] == ["Bernd Muster"]
    assert [x["name"] for x in data["staff_leaders"]] == ["Petra Beispiel"]

    eigene = f"{v['base']}courses/{kurs['event'].pk}/"
    data = ok(v["petra"].get(eigene))
    # Nur Name und Anwesenheit, keine Anmeldenummer, kein Preis
    assert set(data["participants"][0]) == {"id", "name", "attended", "count"}
    data = ok(
        v["petra"].put(
            eigene, {"day": data["today"], "present": [kurs["person"].pk]}, content_type=JSON
        )
    )
    assert data["participants"][0]["count"] == 1

    # Mitglied über den Mitgliederbereich
    konto = make_user("bernd-kurs@example.org")
    zugang = PortalAccess.objects.create(organization=v["org"], membership=v["bernd"], user=konto)
    c = api(konto)
    assert len(ok(c.get(f"/api/portal/{zugang.pk}/courses/"))["courses"]) == 1
    leitung = ok(c.get("/api/me/contexts/"))["leading"]
    assert leitung[0]["kind"] == "member" and leitung[0]["areas"] == ["courses"]


def test_kontext_konto_und_vertraulichkeit(v, kurs):
    ok(leiten(v, gruppe(v), v["staff"]))
    zeile = ok(v["petra"].get("/api/me/contexts/"))["leading"][0]
    assert zeile["kind"] == "staff" and zeile["base"] == v["base"]
    assert zeile["areas"] == ["training"] and zeile["activity"] == "Übungsleiterin"
    assert may_connect(v["user"])
    with rls_bypass():
        # Ohne Rolle: Das Konto bleibt trotzdem und verpflichtet sich zur Vertraulichkeit
        assert with_access().filter(pk=v["user"].pk).exists()
        assert v["user"].pk in vertraulichkeit.required_users(v["org"])


def test_datenbank_verlangt_genau_eins(v, kurs):
    g = gruppe(v)
    felder = {"organization": v["org"], "group_id": g["id"], "role": "leader"}
    with rls_bypass():
        for falsch in (
            {},
            {"membership": v["bernd"], "employment": v["staff"]},
            # Beschäftigung eines anderen Vereins: der Wächter lehnt ab
            {"employment": v["fremd"]},
        ):
            with pytest.raises(IntegrityError), transaction.atomic():
                GroupMember.objects.create(**felder, **falsch)
        with pytest.raises(IntegrityError), transaction.atomic():
            CourseLeader.objects.create(
                organization=v["org"], setup=kurs["setup"], employment=v["fremd"]
            )


def test_datenuebernahme_ohne_beschaeftigung(v):
    g = gruppe(v)
    ok(leiten(v, g, v["staff"]))
    ok(
        v["chef"].post(
            f"{v['api']}training/groups/{g['id']}/members/",
            {"membership": v["bernd"].pk, "role": "leader"},
            content_type=JSON,
        )
    )
    with rls_bypass():
        zeilen = dump_rows(GroupMember, v["org"], None)
        assert [z["membership"] for z in zeilen] == [v["bernd"].pk]
        assert "employment" not in zeilen[0]
        assert dump_rows(TeamMember, v["org"], None) == []
        assert dump_rows(ShiftAssignment, v["org"], None) == []


def test_ende_nennt_und_loest_leitungen(v):
    g = gruppe(v)
    ok(leiten(v, g, v["staff"]))
    erzeugen(v, g, -14, 14)
    with rls_bypass():
        plan = HelperPlan.objects.create(organization=v["org"], title="Sommerfest")
        duty = plan.duties.create(organization=v["org"], name="Theke")
        beginn = timezone.now() + datetime.timedelta(days=10)
        shift = duty.shifts.create(
            organization=v["org"],
            starts_at=beginn,
            ends_at=beginn + datetime.timedelta(hours=3),
            needed=1,
        )
        dienst = ShiftAssignment.objects.create(
            organization=v["org"], shift=shift, employment=v["staff"]
        )
    heute = tag(0)
    with tenant_context(v["org"].pk):
        preview = staff.end_preview(v["org"], v["staff"], heute)
        zeile = auskunft.beschaeftigung(v["user"], [v["org"].pk])[0]
        assert "Trainingsgruppe „Rückenkurs“" in zeile["leitungen"]
        assert set(preview["leads"]) == {
            "Trainingsgruppe „Rückenkurs“",
            "Leitung angelegter Trainings: 2",
            "Helferschichten: 1",
        }
        staff.end(v["org"], v["chef_user"], v["staff"].pk, heute)
        assert SessionLeader.objects.filter(employment=v["staff"]).count() == 3
        dienst.refresh_from_db()
        assert dienst.status == ShiftAssignment.Status.CANCELLED
        assert staff.end_preview(v["org"], v["staff"], tag(90))["leads"] == []


def test_app_verbinden_und_leiten(v, api):
    """Geräteschlüssel genügt für die eigene Leitung, nie für die Verwaltung."""
    ok(leiten(v, gruppe(v), v["staff"]))
    gekoppelt = pair(pairing_code(v["petra"]))
    assert gekoppelt.status_code == 201, gekoppelt.content
    client = app(gekoppelt.json()["token"])
    me = ok(client.get(f"{APP}me/"))
    assert me["portal"] == [] and me["admin"] is False
    assert me["leading"][0]["base"] == v["base"] and me["leading"][0]["areas"] == ["training"]
    assert len(ok(client.get(v["base"] + "training/manage/"))["groups"]) == 1
    assert client.get(v["api"] + "training/").status_code in (401, 403)


def test_app_liste_der_mitarbeitenden_nur_lesen(v, api):
    """Der Vorstand schlägt Mitarbeitende in der App nach; gepflegt wird im Browser."""
    org = v["org"]
    org.enabled_modules = sorted({*org.enabled_modules, "staff"})
    org.save(update_fields=["enabled_modules"])
    chef = make_user("nachsehen@example.org")
    give_role(chef, org, ["members.view", "roles.view", "roles.edit"], name="Vorstand")
    c = app(unlocked(api, chef))
    einheit = admin_units(chef)[0]
    assert {"roles.view"} <= set(einheit["permissions"])
    assert "staff" in einheit["modules"]
    url = f"/api/app/v1/admin/u/{org.pk}/staff/"
    assert c.get(url).json()["employments"]
    assert c.post(url, {}, content_type="application/json").status_code == 405
    # Nur „Rollen und Rechte sehen“ macht noch keine Verwaltung in der App
    leser = make_user("nur-rollen@example.org")
    give_role(leser, org, ["roles.view"], name="Nur Rollen")
    assert not manages_in_app(leser)
