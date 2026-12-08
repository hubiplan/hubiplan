"""Heimspiele belegen die Heimspielstätte der Mannschaft (teams/home_games.py)."""

import dataclasses
import datetime

import pytest
from django.db import IntegrityError, transaction
from django.utils import timezone

from bookings.models import Booking, BookingSlot
from core.tenancy import tenant_context
from events.external import Item
from materials.models import MaterialItem
from teams import feed
from teams.models import Match, Team
from tests.vorrat.spiele import JSON, bald, ok, spiel  # noqa: F401

pytestmark = pytest.mark.django_db


def _halle(org, title="Sporthalle Musterstadt", **rules):
    return MaterialItem.objects.create(
        organization=org,
        kind="facility",
        title=title,
        description="Dreifachhalle",
        location_kind="address",
        address="Beispielweg 1, 12345 Musterstadt",
        booking_rules={"enabled": True, **rules},
    )


@pytest.fixture
def heim(spiel):
    s = spiel
    org = s["org"]
    org.enabled_modules = sorted({*org.enabled_modules, "infrastructure", "bookings"})
    org.save()
    with tenant_context(org.pk):
        s["halle"] = _halle(org)
        s["platz"] = _halle(org, "Sportplatz Musterstadt")
    return s


def _team(s, **data):
    return ok(
        s["wart"].patch(
            f"{s['url']}{s['team'].pk}/",
            {"version": Team.objects.get(pk=s["team"].pk).version, **data},
            content_type=JSON,
        )
    )


def _spiel(s, **extra):
    data = {"opponent": "TV Beispielhausen", "venue": "home", "starts_at": bald(), **extra}
    return ok(s["wart"].post(f"{s['url']}{s['team'].pk}/matches/", data, content_type=JSON))


def _aendern(s, match_id, **data):
    version = Match.objects.get(pk=match_id).version
    return ok(
        s["wart"].patch(
            f"{s['url']}matches/{match_id}/", {"version": version, **data}, content_type=JSON
        )
    )


def _buchungen(match_id, **filters):
    event_id = Match.objects.get(pk=match_id).event_id
    return Booking.objects.filter(event_id=event_id, **filters)


def test_heimspiel_bucht_die_heimspielstaette(heim):
    s = heim
    listing = ok(s["wart"].get(s["url"]))
    assert listing["bookings_on"] is True
    assert {v["name"] for v in listing["venues"]} == {
        "Sporthalle Musterstadt",
        "Sportplatz Musterstadt",
    }
    assert _team(s, home_venue=s["halle"].pk)["home_venue"] == s["halle"].pk
    data = _spiel(s)
    # Ort kommt aus der Heimspielstätte, die Buchung hängt am Termin des Spiels
    assert data["location"] == "Sporthalle Musterstadt"
    assert data["booking"] == {
        "id": data["booking"]["id"],
        "item": "Sporthalle Musterstadt",
        "state": "booked",
    }
    booking = Booking.objects.get(pk=data["booking"]["id"])
    assert booking.item_id == s["halle"].pk and booking.status == Booking.Status.CONFIRMED
    assert booking.starts_at == Match.objects.get(pk=data["id"]).event.starts_at
    assert BookingSlot.objects.filter(booking=booking, confirmed=True).count() == 1
    # Auswärtsspiele buchen nichts
    away = _spiel(s, venue="away", starts_at=bald(days=14))
    assert away["booking"] is None and not _buchungen(away["id"]).exists()


def test_verlegung_absage_und_auswaerts(heim):
    s = heim
    _team(s, home_venue=s["halle"].pk)
    data = _spiel(s)
    # Verlegt: die Buchung zieht mit
    _aendern(s, data["id"], starts_at=bald(days=9, hour=11))
    booking = _buchungen(data["id"]).get()
    assert timezone.localtime(booking.starts_at).hour == 11
    # Abgesagt: Buchung storniert, Halle frei; wieder angesetzt: neue Buchung
    _aendern(s, data["id"], status="cancelled")
    assert not _buchungen(data["id"], status__in=["requested", "confirmed"]).exists()
    assert not BookingSlot.objects.filter(resource=s["halle"]).exists()
    again = _aendern(s, data["id"], status="scheduled")
    assert again["booking"]["state"] == "booked"
    # Zum Auswärtsspiel gemacht: Buchung fällt weg
    _aendern(s, data["id"], venue="away")
    assert not _buchungen(data["id"], status="confirmed").exists()


def test_belegte_halle_wird_zur_pruefung(heim):
    s = heim
    _team(s, home_venue=s["halle"].pk)
    start = datetime.datetime.fromisoformat(bald())
    start = timezone.make_aware(start)
    with tenant_context(s["org"].pk):
        other = Booking.objects.create(
            organization=s["org"],
            item=s["halle"],
            title="Turnier",
            starts_at=start - datetime.timedelta(hours=1),
            ends_at=start + datetime.timedelta(hours=4),
            status=Booking.Status.CONFIRMED,
        )
        from bookings import services

        services.rebuild(other)
    data = _spiel(s)
    assert data["booking"]["state"] == "pending"
    booking = Booking.objects.get(pk=data["booking"]["id"])
    assert booking.needs_review
    assert not BookingSlot.objects.filter(booking=booking, confirmed=True).exists()


def test_freigabe_noetig_macht_eine_anfrage(heim):
    s = heim
    s["halle"].booking_rules = {"enabled": True, "approval": True}
    s["halle"].save()
    _team(s, home_venue=s["halle"].pk)
    data = _spiel(s)
    assert data["booking"]["state"] == "pending"
    assert _buchungen(data["id"]).get().status == Booking.Status.REQUESTED


def test_wechsel_der_heimspielstaette_und_loeschen(heim):
    s = heim
    first = _spiel(s)
    # Noch keine Heimspielstätte: keine Buchung; gesetzt: kommende Heimspiele werden gebucht
    assert first["booking"] is None
    _team(s, home_venue=s["halle"].pk)
    assert _buchungen(first["id"], status="confirmed").get().item_id == s["halle"].pk
    _team(s, home_venue=s["platz"].pk)
    rows = _buchungen(first["id"])
    assert rows.get(item=s["halle"]).status == Booking.Status.CANCELLED
    assert rows.get(item=s["platz"]).status == Booking.Status.CONFIRMED
    # Fremde Buchungen am selben Termin bleiben unberührt
    with tenant_context(s["org"].pk):
        heimfeier = _halle(s["org"], "Vereinsheim")
        match = Match.objects.select_related("event").get(pk=first["id"])
        feier = Booking.objects.create(
            organization=s["org"],
            item=heimfeier,
            title="Feier",
            event=match.event,
            starts_at=match.event.starts_at,
            ends_at=match.event.ends_at,
            status=Booking.Status.CONFIRMED,
        )
    _team(s, home_venue="")
    assert _buchungen(first["id"]).get(item=s["platz"]).status == Booking.Status.CANCELLED
    feier.refresh_from_db()
    assert feier.status == Booking.Status.CONFIRMED
    # Gelöschtes Spiel: Buchung storniert, nicht verwaist
    _team(s, home_venue=s["halle"].pk)
    second = _spiel(s, starts_at=bald(days=21))
    booking_id = second["booking"]["id"]
    ok(s["wart"].delete(f"{s['url']}matches/{second['id']}/"), 204)
    assert Booking.objects.get(pk=booking_id).status == Booking.Status.CANCELLED


def test_spiel_aus_dem_verbandskalender_bucht(heim):
    s = heim
    _team(s, home_venue=s["halle"].pk)
    team = Team.objects.get(pk=s["team"].pk)
    start = timezone.now().replace(microsecond=0) + datetime.timedelta(days=5)
    item = Item(
        key="spiel-1",
        title="D1 - TV Beispielhausen",
        description="",
        location="",
        starts_at=start,
        ends_at=start + datetime.timedelta(hours=2),
        all_day=False,
        is_cancelled=False,
    )
    with tenant_context(s["org"].pk):
        feed.apply(team, [item])
        match = Match.objects.get(team=team, remote_key="spiel-1")
        assert match.venue == Match.Venue.HOME
        assert _buchungen(match.pk, status="confirmed").exists()
        # Vom Verband abgesagt: Buchung storniert
        feed.apply(team, [dataclasses.replace(item, is_cancelled=True)])
        assert not _buchungen(match.pk, status__in=["requested", "confirmed"]).exists()


def test_nur_buchbare_anlagen_des_vereins(heim, orgs):
    s = heim
    s["halle"].booking_rules = {"enabled": False}
    s["halle"].save()
    resp = s["wart"].patch(
        f"{s['url']}{s['team'].pk}/", {"home_venue": s["halle"].pk}, content_type=JSON
    )
    assert resp.status_code == 400 and "home_venue" in resp.json()
    with tenant_context(orgs["b"].pk):
        fremd = _halle(orgs["b"], "Fremde Halle")
    resp = s["wart"].patch(
        f"{s['url']}{s['team'].pk}/", {"home_venue": fremd.pk}, content_type=JSON
    )
    assert resp.status_code == 400
    # Auch die Datenbank lässt keine fremde Anlage zu
    with tenant_context(s["org"].pk), pytest.raises(IntegrityError), transaction.atomic():
        Team.objects.filter(pk=s["team"].pk).update(home_venue_id=fremd.pk)


def test_ohne_belegung_keine_buchung(heim):
    s = heim
    _team(s, home_venue=s["halle"].pk)
    s["org"].enabled_modules = sorted(set(s["org"].enabled_modules) - {"bookings"})
    s["org"].save()
    data = _spiel(s)
    assert data["booking"] is None and not _buchungen(data["id"]).exists()
    assert ok(s["wart"].get(s["url"]))["venues"] == []
