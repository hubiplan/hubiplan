"""Demodaten der Pilotorganisationen und Entfernen alter Demodaten."""

import io

import pytest
from django.core.management import call_command

from access.models import RoleAssignment
from accounts.models import User
from members.models import Membership, MemberType, Person
from organizations.models import Department, Organization

from .factories import give_role, make_org, make_user

# Demodaten anlegen dauert je Test einige Sekunden (siehe conftest: langsam = zuerst)
pytestmark = [pytest.mark.django_db, pytest.mark.langsam]

PILOT_FED = "Bürger-Schützenverein Neuss-Grimlinghausen von 1855 e.V."
PILOT_CLUB = "Hubertus-Schützenverein Neuss-Grimlinghausen von 1920"
ZUEGE = [
    "Herolde",
    "Strauchdiebe",
    "Hippelänger Prachtkerle",
    "Rose vom Rhein",
    "Drüje Fuchs",
    "Dörper Jonge",
    "Dööschtije Jonge",
    "Dicke Fründe",
    "Hippelänger Gömbötz",
    "Die härtesten unter der Sonne",
    "Wesse mer noch net",
    "Jot drop",
    "De Zojetrockene",
    "Hubertus Fanfaren-Corps",
]


def seed():
    call_command("seed_testdata", password="Test-Passwort-123", stdout=io.StringIO())


def test_pilotorganisationen_und_zuege():
    seed()
    fed = Organization.objects.get(name=PILOT_FED)
    club = Organization.objects.get(name=PILOT_CLUB)
    assert fed.type == "federation" and club.parent == fed
    assert (club.department_label, club.department_label_plural) == ("Zug", "Züge")
    assert (
        list(Department.objects.filter(organization=club).values_list("name", flat=True)) == ZUEGE
    )
    # Mitglieder sinnvoll auf die Züge verteilt
    for zug in Department.objects.filter(organization=club):
        assert zug.unit_memberships.count() >= 8
    assert Membership.objects.filter(organization=club).count() > 150
    assert MemberType.objects.filter(organization=club).count() == 4
    assert set(Organization.objects.exclude(type="unit").values_list("name", flat=True)) == {
        PILOT_FED,
        PILOT_CLUB,
        "HUBIplan",
    }


def test_nur_wenige_testzugaenge_alle_erfunden():
    seed()
    emails = set(User.objects.values_list("email", flat=True))
    assert emails == {
        "plattform@hubiplan.test",
        "vorstand@bsv-grimlinghausen.test",
        "vorstand@hubertus-grimlinghausen.test",
        "kasse@hubertus-grimlinghausen.test",
    }
    kasse = User.objects.get(email="kasse@hubertus-grimlinghausen.test")
    perms = RoleAssignment.objects.get(user=kasse).role.permissions
    assert "members.edit" not in perms and "members.view" in perms
    # Mitgliederdaten sind erfunden
    from members.models import ContactDetails

    assert all(c.email.endswith(".test") for c in ContactDetails.objects.all())


def test_wiederholbar():
    seed()
    counts = (Membership.objects.count(), Person.objects.count(), RoleAssignment.objects.count())
    seed()
    assert (
        Membership.objects.count(),
        Person.objects.count(),
        RoleAssignment.objects.count(),
    ) == counts


def test_zuege_in_der_api_in_reihenfolge(api):
    seed()
    user = User.objects.get(email="vorstand@hubertus-grimlinghausen.test")
    club = Organization.objects.get(name=PILOT_CLUB)
    names = [d["name"] for d in api(user).get(f"/api/orgs/{club.pk}/departments/").json()]
    assert names == ZUEGE


ZUG_ROLLEN = ["Oberleutnant", "Leutnant", "Spieß", "Kassierer", "Schriftführer"]


class TestZugrollen:
    def test_jeder_zug_hat_die_fuenf_rollen_in_reihenfolge(self):
        seed()
        club = Organization.objects.get(name=PILOT_CLUB)
        for zug in Department.objects.filter(organization=club):
            assert [r.name for r in zug.unit_roles.all()] == ZUG_ROLLEN
            # nur zur Information: ohne Rechte
            assert all(r.permissions == [] for r in zug.unit_roles.all())

    def test_besetzung_mit_mehrfachrollen_und_luecken(self):
        from members.models import DepartmentRoleHolder

        seed()
        club = Organization.objects.get(name=PILOT_CLUB)
        doppelt = frei = 0
        for zug in Department.objects.filter(organization=club):
            holders = DepartmentRoleHolder.objects.filter(role__department=zug)
            # Inhaber sind Mitglieder dieses Zugs
            for h in holders:
                assert h.membership.department_memberships.filter(department=zug).exists()
            people = [h.membership_id for h in holders]
            doppelt += len(people) != len(set(people))
            frei += holders.count() < len(ZUG_ROLLEN)
        assert doppelt >= 3 and frei >= 2

    def test_wiederholbar_und_alte_rolle_wird_oberleutnant(self):
        from members.models import DepartmentRoleHolder

        seed()
        club = Organization.objects.get(name=PILOT_CLUB)
        herolde = Department.objects.get(organization=club, name="Herolde")
        ol = herolde.unit_roles.get(name="Oberleutnant")
        holder = DepartmentRoleHolder.objects.get(role=ol)
        # Stand der früheren Demodaten nachstellen: Rolle hieß „Zugführer“
        ol.name = "Zugführer"
        ol.save()
        count = DepartmentRoleHolder.objects.count()
        seed()
        ol.refresh_from_db()
        assert ol.name == "Oberleutnant"
        assert DepartmentRoleHolder.objects.get(role=ol) == holder
        assert DepartmentRoleHolder.objects.count() == count

    def test_hoechstens_zwei_rollen_je_person_auch_bei_alten_daten(self):
        """Früherer Stand: nur Oberleutnant und Spieß besetzt, der Rest wird ergänzt."""
        from collections import Counter

        from members.models import DepartmentRoleHolder

        seed()
        club = Organization.objects.get(name=PILOT_CLUB)
        DepartmentRoleHolder.objects.filter(
            role__department__organization=club,
            role__name__in=["Leutnant", "Kassierer", "Schriftführer"],
        ).delete()
        seed()
        for zug in Department.objects.filter(organization=club):
            per_person = Counter(
                DepartmentRoleHolder.objects.filter(role__department=zug).values_list(
                    "membership_id", flat=True
                )
            )
            assert max(per_person.values()) <= 2, zug.name

    def test_zugansicht_zeigt_inhaber(self, api):
        seed()
        user = User.objects.get(email="vorstand@hubertus-grimlinghausen.test")
        club = Organization.objects.get(name=PILOT_CLUB)
        deps = api(user).get(f"/api/orgs/{club.pk}/departments/").json()
        roles = deps[0]["roles"]
        assert [r["name"] for r in roles] == ZUG_ROLLEN
        assert roles[0]["holders"] and roles[0]["holders"][0]["name"]


def test_mehrere_rollen_je_person_in_derselben_abteilung(api):
    """Eine Person kann z. B. Spieß und Kassierer zugleich sein."""
    from members.models import DepartmentRoleHolder

    from .factories import make_member

    club = make_org("Verein")
    board = make_user("board@example.org")
    give_role(board, club)
    zug = Department.objects.create(organization=club, name="1. Zug", founding_year=1990)
    spiess = zug.unit_roles.create(organization=club, name="Spieß")
    kasse = zug.unit_roles.create(organization=club, name="Kassierer")
    assert (spiess.position, kasse.position) == (1, 2)
    m = make_member(club, "Sina", "Spieß", "sina@example.org", departments=[zug])
    for role in (spiess, kasse):
        resp = api(board).post(
            f"/api/orgs/{club.pk}/members/{m.pk}/department-roles/",
            {"role": role.pk, "valid_from": "2024-01-01"},
            content_type="application/json",
        )
        assert resp.status_code == 201, resp.json()
    assert DepartmentRoleHolder.objects.filter(membership=m).count() == 2
    deps = api(board).get(f"/api/orgs/{club.pk}/departments/").json()
    assert [r["holders"][0]["name"] for r in deps[0]["roles"]] == ["Sina Spieß", "Sina Spieß"]


class TestKassendaten:
    @pytest.fixture(autouse=True)
    def heute(self, monkeypatch):
        import datetime

        monkeypatch.setattr(
            "finance.seed.timezone.localdate", lambda *a: datetime.date(2026, 10, 24)
        )

    def test_konten_kategorien_buchungen(self):
        from finance import services
        from finance.models import Account, Booking, Category

        seed()
        club = Organization.objects.get(name=PILOT_CLUB)
        fed = Organization.objects.get(name=PILOT_FED)
        assert list(Account.objects.filter(organization=club).values_list("name", flat=True)) == [
            "Girokonto",
            "Barkasse",
            "Sparkonto Rücklage",
        ]
        beitraege = Category.objects.get(organization=club, name="Mitgliedsbeiträge")
        assert beitraege.kind == Category.Kind.INCOME
        bookings = Booking.objects.filter(organization=club)
        assert 40 <= bookings.count() <= 80
        assert set(bookings.values_list("kind", flat=True)) == {"income", "expense", "transfer"}
        # lückenlose Nummern, alle im laufenden Geschäftsjahr und nicht in der Zukunft
        assert sorted(bookings.values_list("number", flat=True)) == list(
            range(1, bookings.count() + 1)
        )
        assert all(b.year == 2026 and b.date.isoformat() <= "2026-10-24" for b in bookings)
        assert bookings.filter(membership__isnull=False).exists()
        assert bookings.filter(department__name="Hubertus Fanfaren-Corps").exists()
        # Bestände plausibel (keine Barkasse im Minus)
        for account in Account.objects.filter(organization=club):
            assert services.balance(account) > 0
        assert Booking.objects.filter(organization=fed).count() >= 4
        # Steuerbereiche nur beim Verein (eingeschaltet), nicht beim Dachverband
        assert not Category.objects.filter(organization=fed).exclude(tax_area="").exists()
        overview = services.overview(club, 2026)
        assert overview["tax_areas"]
        # Beispiel-Veranstaltung mit den Festbuchungen
        from finance.models import Project
        from finance.projects import evaluation

        fest = Project.objects.get(organization=club)
        assert fest.name == "Schützenfest 2026"
        assert fest.series.name == "Schützenfest"
        result = evaluation(fest)
        assert result["booking_count"] >= 8
        assert {c["name"] for c in result["categories"]} >= {
            "Schützenfest Festzelt",
            "Schützenfest Getränke",
        }

    def test_wiederholbar(self):
        from finance.models import Account, Booking

        seed()
        counts = (Booking.objects.count(), Account.objects.count())
        seed()
        assert (Booking.objects.count(), Account.objects.count()) == counts

    def test_kassen_api_fuer_kassierer(self, api):
        seed()
        kasse = User.objects.get(email="kasse@hubertus-grimlinghausen.test")
        club = Organization.objects.get(name=PILOT_CLUB)
        resp = api(kasse).get(f"/api/orgs/{club.pk}/finance/accounts/")
        assert resp.status_code == 200


def test_webseite_des_demovereins(settings):
    from django.test import Client

    from honors.models import Reign
    from website import privacy
    from website.models import Website

    seed()
    club = Organization.objects.get(name=PILOT_CLUB)
    site = Website.objects.get(organization=club)
    assert site.state == "maintenance" and "website" in club.enabled_modules
    assert site.domains.get().hostname.endswith(".test")
    assert site.privacy_text
    assert privacy.facts(site)["honors"]
    assert Reign.objects.filter(organization=club).count() > 10
    # wiederholbar
    counts = (Reign.objects.count(), RoleAssignment.objects.count(), club.social_links.count())
    seed()
    assert (
        Reign.objects.count(),
        RoleAssignment.objects.count(),
        club.social_links.count(),
    ) == counts
    # Öffentliche Sicht (nur im Test auf „öffentlich“ geschaltet)
    site.state = "public"
    site.save()
    c = Client()
    info = c.get(f"/api/public/site/v1/{site.public_key}/").json()
    assert info["unit_label_plural"] == "Züge"
    assert {"instagram", "facebook", "tiktok", "x"} <= {s["kind"] for s in info["social"]}
    board = c.get(f"/api/public/site/v1/{site.public_key}/board/").json()
    assert [r["name"] for r in board["roles"]][:2] == ["1. Brudermeister", "2. Brudermeister"]
    assert len(board["chronicle"][0]["holders"]) == 2
    honors = c.get(f"/api/public/site/v1/{site.public_key}/honors/").json()["dignities"]
    assert [d["name"] for d in honors] == ["König", "Prinz", "Schülerprinz"]
