"""Mitarbeitende ohne Mitgliedschaft: Beschäftigung, Tätigkeitsrollen, Ende und Aufräumen
(docs/mitarbeitende.md)."""

from __future__ import annotations

import datetime

import pytest
from django.core import mail

from access import staff
from access.models import Employment, Role, RoleAssignment
from access.permissions import assigned_permissions, organizations_for
from accounts.deletion import with_access
from accounts.models import User
from core.tenancy import rls_bypass, tenant_context
from memberaccess.services import department_contexts
from organizations.models import Department, DepartmentRole
from privacy import auskunft as privacy_auskunft
from privacy import vertraulichkeit
from privacy.models import PrivacySettings

from .factories import give_role, make_user

pytestmark = pytest.mark.django_db
JSON = "application/json"


def url(org, rest=""):
    return f"/api/orgs/{org.pk}/staff/{rest}"


@pytest.fixture
def club(orgs):
    club = orgs["a"]
    club.enabled_modules = [*club.enabled_modules, "staff"]
    club.save()
    return club


@pytest.fixture
def office_role(club):
    with rls_bypass():
        return Role.objects.create(
            organization=club,
            name="Geschäftsstelle",
            kind=Role.Kind.ACTIVITY,
            permissions=["members.view", "events.edit"],
        )


def new_staff(c, club, role, **extra):
    data = {
        "first_name": "Petra",
        "last_name": "Beispiel",
        "email": "Petra@Example.org",
        "activity": "Leitung der Geschäftsstelle",
        "kind": "employed",
        "phone": "0123 456789",
        "valid_from": "2026-01-01",
        "valid_until": None,
        "roles": [role.pk],
        **extra,
    }
    return c.post(url(club), data, content_type=JSON)


def test_ohne_modul_keine_seite(api, orgs, board_a):
    assert api(board_a).get(url(orgs["a"])).status_code in (403, 404)


def test_anlegen_mit_konto_einladung_und_rolle(api, club, board_a, office_role):
    c = api(board_a)
    mail.outbox.clear()
    r = new_staff(c, club, office_role)
    assert r.status_code == 201, r.content
    row = r.json()
    assert row["invited"] is True
    assert row["email"] == "petra@example.org"
    assert row["kind_label"] == "angestellt"
    assert [x["name"] for x in row["roles"]] == ["Geschäftsstelle"]
    assert len(mail.outbox) == 1

    user = User.objects.get(email="petra@example.org")
    assert not user.has_usable_password()
    with rls_bypass():
        employment = Employment.objects.get(pk=row["id"])
        assignment = RoleAssignment.objects.get(user=user, organization=club)
    assert employment.user == user
    assert assignment.employment == employment
    assert assignment.valid_from == datetime.date(2026, 1, 1)
    # Rechte der Tätigkeitsrolle gelten für das Konto
    assert {"members.view", "events.edit"} <= assigned_permissions(user, club)

    listing = c.get(url(club)).json()
    assert [e["name"] for e in listing["employments"]] == ["Petra Beispiel"]
    assert [x["name"] for x in listing["roles"]] == ["Geschäftsstelle"]
    assert {k["value"] for k in listing["kinds"]} == {
        "employed",
        "minijob",
        "fee",
        "volunteer",
        "external",
    }


def test_nur_taetigkeitsrollen(api, club, board_a):
    with rls_bypass():
        amt = Role.objects.create(organization=club, name="Kassierer", permissions=[])
    r = new_staff(api(board_a), club, amt)
    assert r.status_code == 400
    assert "roles" in r.json()


def test_zweite_laufende_beschaeftigung_abgelehnt(api, club, board_a, office_role):
    c = api(board_a)
    assert new_staff(c, club, office_role).status_code == 201
    assert new_staff(c, club, office_role).status_code == 400


def test_taetigkeit_ist_nie_vorstand(club):
    with rls_bypass():
        role = Role.objects.create(
            organization=club,
            name="Hauswart",
            kind=Role.Kind.ACTIVITY,
            is_board=True,
            represents=True,
            on_letterhead=True,
            in_chronicle=True,
        )
    role.refresh_from_db()
    assert not (role.is_board or role.represents or role.on_letterhead or role.in_chronicle)


def test_vorlage_legt_taetigkeitsrolle_an(api, club, board_a):
    c = api(board_a)
    ids = [t["id"] for t in c.get(url(club, "templates/")).json()]
    assert "office" in ids
    r = c.post(url(club, "templates/"), {"template": "office"}, content_type=JSON)
    assert r.status_code == 201, r.content
    with rls_bypass():
        role = Role.objects.get(pk=r.json()["id"])
    assert role.kind == Role.Kind.ACTIVITY
    assert role.name == "Geschäftsstelle"
    assert role.permissions
    # zweites Mal: eigener Name
    again = c.post(url(club, "templates/"), {"template": "office"}, content_type=JSON)
    assert again.json()["name"] == "Geschäftsstelle 2"
    assert c.post(url(club, "templates/"), {"template": "x"}, content_type=JSON).status_code == 400


def test_aendern_mit_versionspruefung(api, club, board_a, office_role):
    c = api(board_a)
    row = new_staff(c, club, office_role).json()
    r = c.patch(
        url(club, f"{row['id']}/"),
        {"activity": "Geschäftsführung", "version": row["version"]},
        content_type=JSON,
    )
    assert r.status_code == 200, r.content
    assert r.json()["activity"] == "Geschäftsführung"
    stale = c.patch(
        url(club, f"{row['id']}/"),
        {"activity": "Alt", "version": row["version"]},
        content_type=JSON,
    )
    assert stale.status_code == 409


def test_beenden_beendet_nur_rollen_der_beschaeftigung(api, club, board_a, office_role):
    c = api(board_a)
    row = new_staff(c, club, office_role).json()
    user = User.objects.get(email="petra@example.org")
    give_role(user, club, ["members.view"], name="Kassenprüfer")

    preview = c.get(url(club, f"{row['id']}/end/?day=2026-06-30")).json()
    assert preview["roles"] == ["Geschäftsstelle"]
    assert preview["other_roles"] == ["Kassenprüfer"]

    r = c.post(url(club, f"{row['id']}/end/"), {"day": "2026-06-30"}, content_type=JSON)
    assert r.status_code == 200, r.content
    with rls_bypass():
        by_role = {
            a.role.name: a.valid_until
            for a in RoleAssignment.objects.filter(user=user, organization=club)
        }
    assert by_role["Geschäftsstelle"] == datetime.date(2026, 6, 30)
    assert by_role["Kassenprüfer"] is None


def test_fremder_verein_sieht_nichts(api, club, board_a, board_b, office_role):
    row = new_staff(api(board_a), club, office_role).json()
    c = api(board_b)
    assert c.get(url(club)).status_code in (403, 404)
    assert c.get(url(club, f"{row['id']}/")).status_code in (403, 404)


def test_vertraulichkeit_fuer_mitarbeitende_nicht_abschaltbar(api, club, board_a, office_role):
    new_staff(api(board_a), club, office_role)
    user = User.objects.get(email="petra@example.org")
    with rls_bypass():
        PrivacySettings.objects.update_or_create(
            organization=club, defaults={"pledge_off_roles": [office_role.pk]}
        )
    assert user.pk in vertraulichkeit.required_users(club)


def test_auskunft_nennt_beschaeftigung(api, club, board_a, office_role):
    new_staff(api(board_a), club, office_role)
    user = User.objects.get(email="petra@example.org")
    rows = privacy_auskunft.beschaeftigung(user, [club.pk])
    assert len(rows) == 1
    assert "Leitung der Geschäftsstelle" in str(rows[0])


def test_nach_einem_jahr_nur_noch_historie(api, club, board_a, office_role):
    c = api(board_a)
    row = new_staff(c, club, office_role).json()
    c.post(url(club, f"{row['id']}/end/"), {"day": "2026-01-31"}, content_type=JSON)

    assert staff.reduce_due(datetime.datetime(2027, 1, 15, 12, tzinfo=datetime.UTC)) == 0
    later = datetime.datetime(2027, 3, 1, 12, tzinfo=datetime.UTC)
    assert staff.reduce_due(later) == 1
    with rls_bypass():
        employment = Employment.objects.get(pk=row["id"])
    assert employment.phone == ""
    assert employment.reduced_at is not None
    assert employment.activity == "Leitung der Geschäftsstelle"

    listed = c.get(url(club)).json()["employments"][0]
    assert listed["reduced"] is True
    assert listed["email"] == ""
    assert listed["roles"] == []
    # Historie lässt sich nicht mehr ändern
    r = c.patch(
        url(club, f"{row['id']}/"),
        {"activity": "x", "version": listed["version"]},
        content_type=JSON,
    )
    assert r.status_code == 400


def test_ohne_rollenrecht_kein_zugriff(api, club, office_role):
    user = make_user("leser@example.org")
    give_role(user, club, ["members.view"], name="Leser")
    assert api(user).get(url(club)).status_code == 403


# --- Rollen von Untereinheiten ---


@pytest.fixture
def unit_role(club):
    club.department_access_enabled = True
    club.save()
    with tenant_context(club.pk):
        youth = Department.objects.create(
            organization=club, name="Jugend", founding_year=1990, self_managed=True
        )
        Department.objects.create(
            organization=club, parent=youth, name="Gruppe 1", founding_year=1995
        )
        Department.objects.create(
            organization=club, name="Senioren", founding_year=1950, self_managed=True
        )
        return DepartmentRole.objects.create(
            department=youth, name="Betreuung", permissions=["members.view", "todos.edit"]
        )


def test_rolle_einer_untereinheit_gilt_nur_dort(api, club, board_a, unit_role):
    c = api(board_a)
    choices = c.get(url(club)).json()["roles"]
    assert [(r["name"], r["unit"]) for r in choices] == [("Betreuung (Jugend)", "Jugend")]
    row = new_staff(c, club, unit_role).json()
    assert [r["name"] for r in row["roles"]] == ["Betreuung (Jugend)"]
    user = User.objects.get(email="petra@example.org")

    # in der Einheit selbst kein einziges Recht
    assert assigned_permissions(user, club) == set()
    assert organizations_for(user) == []
    # in der Untereinheit und darunter ja, in anderen Untereinheiten nicht
    contexts = department_contexts(user)
    assert {ctx.department.name for ctx in contexts.values()} == {"Jugend", "Gruppe 1"}
    assert all("members.view" in ctx.permissions for ctx in contexts.values())

    staff_client = api(user)
    assert staff_client.get(f"/api/orgs/{club.pk}/members/").status_code in (403, 404)
    dept = unit_role.department_id
    assert staff_client.get(f"/api/depts/{dept}/members/").status_code == 200
    assert staff_client.get(f"/api/depts/{dept}/todos/").status_code == 200
    other = Department.objects.filter(name="Senioren").first()
    assert other is None or staff_client.get(f"/api/depts/{other.pk}/members/").status_code == 404

    # Das Konto gilt nicht als verwaist, und die Vertraulichkeit ist Pflicht
    with rls_bypass():
        assert with_access().filter(pk=user.pk).exists()
        assert user.pk in vertraulichkeit.required_users(club)

    c.post(url(club, f"{row['id']}/end/"), {"day": "2026-01-31"}, content_type=JSON)
    assert department_contexts(user) == {}


def test_untereinheit_nur_zur_wahl_wenn_selbst_verwaltet(api, club, board_a, unit_role):
    c = api(board_a)
    row = new_staff(c, club, unit_role).json()
    with tenant_context(club.pk):
        Department.objects.filter(pk=unit_role.department_id).update(self_managed=False)
    user = User.objects.get(email="petra@example.org")
    assert department_contexts(user) == {}
    assert c.get(url(club)).json()["roles"] == []
    # Andere Angaben lassen sich weiter ändern, die Rolle bleibt stehen
    r = c.patch(
        url(club, f"{row['id']}/"),
        {"activity": "Betreuung", "roles": [unit_role.pk], "version": row["version"]},
        content_type=JSON,
    )
    assert r.status_code == 200, r.content


def test_rolle_eines_fremden_vereins_abgelehnt(api, orgs, club, board_a):
    with tenant_context(orgs["b"].pk):
        dept = Department.objects.create(
            organization=orgs["b"], name="Fremd", founding_year=1990, self_managed=True
        )
        role = DepartmentRole.objects.create(department=dept, name="Leitung", permissions=[])
    assert new_staff(api(board_a), club, role).status_code == 400
