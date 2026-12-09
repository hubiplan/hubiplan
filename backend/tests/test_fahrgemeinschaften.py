"""Fahrgemeinschaften zu Terminen im Mitgliederbereich (Modul „rides“). Nur erfundene Daten."""

import datetime

import pytest
from django.utils import timezone

from core.tenancy import rls_bypass, tenant_context

from .factories import make_member, make_user

pytestmark = pytest.mark.django_db
JSON = "application/json"


@pytest.fixture
def club(orgs):
    org = orgs["a"]
    org.enabled_modules = sorted({*org.enabled_modules, "members", "events", "portal", "rides"})
    org.member_portal_enabled = True
    org.save()
    return org


def _zugang(club, first, last):
    from memberaccess.models import PortalAccess

    member = make_member(club, first, last)
    user = make_user(f"{first.lower()}-fahrt@example.org")
    with rls_bypass():
        access = PortalAccess.objects.create(organization=club, membership=member, user=user)
    return user, access


def _termin(org, days, **more):
    from events.models import Event

    start = timezone.now() + datetime.timedelta(days=days)
    with rls_bypass(), tenant_context(org.pk):
        return Event.objects.create(
            organization=org,
            title="Bezirksschützenfest",
            starts_at=start,
            ends_at=start + datetime.timedelta(hours=3),
            **more,
        )


def _tag(event):
    return timezone.localdate(event.starts_at).isoformat()


def test_anbieten_mitfahren_suchen(api, club):
    anna, a_access = _zugang(club, "Anna", "Fahrer")
    ben, b_access = _zugang(club, "Ben", "Mitfahrer")
    cara, c_access = _zugang(club, "Cara", "Sucht")
    fest = _termin(club, 4)
    tag = _tag(fest)
    url = lambda acc: f"/api/portal/{acc.pk}/events/{fest.pk}/rides/"  # noqa: E731

    leer = api(anna).get(f"{url(a_access)}?date={tag}")
    assert leer.status_code == 200, leer.content
    assert leer.json()["open"] is True and leer.json()["offers"] == []

    # Cara sucht, Anna bietet zwei Plätze an
    r = api(cara).post(f"{url(c_access)}search/", {"date": tag, "place": "Nordstadt"}, JSON)
    assert r.status_code == 200, r.content
    assert r.json()["searching"] is True
    r = api(anna).post(
        url(a_access),
        {"date": tag, "seats": 2, "departs_at": "17:30", "meeting_point": "Vereinsheim"},
        JSON,
    )
    assert r.status_code == 200, r.content
    offer = r.json()["offers"][0]
    assert offer["mine"] and offer["free"] == 2 and offer["departs_at"] == "17:30"
    assert r.json()["requests"][0]["name"] == "Cara Sucht"

    # Ben und Cara fahren mit; Caras Gesuch verschwindet; danach ist die Fahrt voll
    for user, acc in ((ben, b_access), (cara, c_access)):
        r = api(user).post(f"{url(acc)}{offer['id']}/seat/", {}, JSON)
        assert r.status_code == 200, r.content
    data = r.json()
    assert data["seat"] == offer["id"] and data["requests"] == []
    assert data["offers"][0]["passengers"] == ["Ben Mitfahrer", "Cara Sucht"]
    assert data["offers"][0]["free"] == 0
    # Weniger Plätze als Mitfahrende geht nicht
    r = api(anna).post(url(a_access), {"date": tag, "seats": 1}, JSON)
    assert r.status_code == 400
    # Ben steigt aus, Anna zieht zurück
    r = api(ben).delete(f"{url(b_access)}seat/?date={tag}")
    assert r.json()["offers"][0]["passengers"] == ["Cara Sucht"]
    r = api(anna).delete(f"{url(a_access)}?date={tag}")
    assert r.status_code == 200 and r.json()["offers"] == []


def test_regeln(api, club, orgs):
    anna, a_access = _zugang(club, "Anna", "Fahrer")
    ben, b_access = _zugang(club, "Ben", "Fahrer")
    fest = _termin(club, 3)
    tag = _tag(fest)
    url = lambda acc: f"/api/portal/{acc.pk}/events/{fest.pk}/rides/"  # noqa: E731
    r = api(anna).post(url(a_access), {"date": tag, "seats": 3}, JSON)
    ride = r.json()["offers"][0]["id"]
    # Selbst mitfahren geht nicht, wer selbst fährt, fährt nicht mit
    assert api(anna).post(f"{url(a_access)}{ride}/seat/", {}, JSON).status_code == 400
    api(ben).post(url(b_access), {"date": tag, "seats": 2}, JSON)
    assert api(ben).post(f"{url(b_access)}{ride}/seat/", {}, JSON).status_code == 400
    # Falscher Tag, zu viele Plätze
    falsch = (timezone.localdate(fest.starts_at) + datetime.timedelta(days=1)).isoformat()
    assert api(anna).post(url(a_access), {"date": falsch, "seats": 2}, JSON).status_code == 400
    assert api(anna).post(url(a_access), {"date": tag, "seats": 9}, JSON).status_code == 400
    # Vergangene und abgesagte Termine sind geschlossen
    alt = _termin(club, -2)
    r = api(anna).get(f"/api/portal/{a_access.pk}/events/{alt.pk}/rides/?date={_tag(alt)}")
    assert r.json()["open"] is False
    abgesagt = _termin(club, 6, is_cancelled=True)
    r = api(anna).post(
        f"/api/portal/{a_access.pk}/events/{abgesagt.pk}/rides/",
        {"date": _tag(abgesagt), "seats": 2},
        JSON,
    )
    assert r.status_code == 400
    # Ohne Modul: 404
    club.enabled_modules = [m for m in club.enabled_modules if m != "rides"]
    club.save()
    assert api(anna).get(f"{url(a_access)}?date={tag}").status_code == 404


def test_auskunft_nennt_fahrten(club):
    from events.auskunft import teil
    from events.models import Ride
    from members.auskunft import Anfrage

    _, access = _zugang(club, "Anna", "Fahrer")
    fest = _termin(club, 3)
    with tenant_context(club.pk):
        Ride.objects.create(
            organization=club,
            event=fest,
            date=timezone.localdate(fest.starts_at),
            driver=access.membership,
            seats=2,
        )
        files = teil(Anfrage(membership=access.membership, org=club, org_ids=[club.pk]))
    assert "fahrgemeinschaften.json" in files


def test_fahrten_gehen_mit_den_mitgliedsdaten(club):
    """Treffpunkt, Mitfahrten und Gesuche bleiben nicht, wenn die Mitgliedsdaten gelöscht
    werden (Datenschutzkonzept Stufe 1)."""
    from events.models import Ride, RidePassenger, RideRequest
    from members.workflows import purge_membership

    _, a_access = _zugang(club, "Anna", "Fahrer")
    _, b_access = _zugang(club, "Ben", "Mitfahrer")
    _, c_access = _zugang(club, "Cara", "Sucht")
    fest = _termin(club, 4)
    tag = timezone.localdate(fest.starts_at)
    with rls_bypass():
        fahrt = Ride.objects.create(
            organization=club,
            event=fest,
            date=tag,
            driver=a_access.membership,
            seats=2,
            meeting_point="Musterweg 1",
        )
        RidePassenger.objects.create(organization=club, ride=fahrt, membership=b_access.membership)
        RideRequest.objects.create(
            organization=club, event=fest, date=tag, membership=c_access.membership
        )
    with tenant_context(club.pk):
        purge_membership(b_access.membership)
        purge_membership(c_access.membership)
    with rls_bypass():
        assert Ride.objects.filter(pk=fahrt.pk).exists()
        assert not RidePassenger.objects.exists() and not RideRequest.objects.exists()
    with tenant_context(club.pk):
        purge_membership(a_access.membership)
    with rls_bypass():
        assert not Ride.objects.exists()
