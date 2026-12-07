"""Fahrgemeinschaften zu Terminen (Modul „rides“, docs/fahrgemeinschaften.md).

Mitglieder bieten zu einem Termin ihres Vereins eine Mitfahrt an, fahren bei anderen mit
oder melden, dass sie eine Mitfahrt suchen. Wer anbietet, mitfährt oder sucht, ist für die
anderen Mitglieder, die den Termin sehen, mit Namen sichtbar; mehr nicht (keine Anschrift,
keine Telefonnummer). Ein Mitglied fährt je Termin und Tag höchstens einmal mit; wer selbst
fährt, fährt nicht zugleich mit.
"""

from __future__ import annotations

import datetime

from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework.exceptions import ValidationError

from access.modules import module_on

from .models import Event, Ride, RidePassenger, RideRequest
from .recurrence import occurrences

MODULE = "rides"


def enabled(club) -> bool:
    return module_on(club, MODULE)


def _name(membership) -> str:
    p = membership.person
    return f"{p.first_name} {p.last_name}".strip()


def check_day(club, event: Event, day: datetime.date) -> None:
    """Fahrten nur zu nicht abgesagten Terminen des eigenen Vereins, an einem Tag des Termins,
    der nicht vorbei ist."""
    if event.organization_id != club.pk:
        raise ValidationError(
            gettext("Fahrgemeinschaften gibt es nur zu Terminen des eigenen Vereins.")
        )
    if day < timezone.localdate():
        raise ValidationError(gettext("Der Termin ist schon vorbei."))
    tz = timezone.get_current_timezone()
    start = datetime.datetime.combine(day, datetime.time.min, tzinfo=tz)
    found = [
        o
        for o in occurrences([event], start, start + datetime.timedelta(days=1))
        if timezone.localdate(o.starts_at) == day
    ]
    if not found:
        raise ValidationError(gettext("An diesem Tag findet der Termin nicht statt."))
    if all(o.is_cancelled for o in found):
        raise ValidationError(gettext("Der Termin ist abgesagt."))


def overview(club, event: Event, day: datetime.date, membership_id: int) -> dict:
    rides = list(
        Ride.objects.filter(organization=club, event=event, date=day)
        .select_related("driver__person")
        .prefetch_related("passengers__membership__person")
    )
    requests = list(
        RideRequest.objects.filter(organization=club, event=event, date=day).select_related(
            "membership__person"
        )
    )
    mine_driving = any(r.driver_id == membership_id for r in rides)
    mine_seat = next(
        (r.pk for r in rides for p in r.passengers.all() if p.membership_id == membership_id),
        None,
    )
    offers = []
    for r in rides:
        names = [_name(p.membership) for p in r.passengers.all()]
        offers.append(
            {
                "id": r.pk,
                "driver_name": _name(r.driver),
                "seats": r.seats,
                "free": max(0, r.seats - len(names)),
                "meeting_point": r.meeting_point,
                "departs_at": r.departs_at.strftime("%H:%M") if r.departs_at else None,
                "note": r.note,
                "passengers": names,
                "mine": r.driver_id == membership_id,
                "joined": mine_seat == r.pk,
            }
        )
    return {
        "date": day,
        "offers": offers,
        "requests": [
            {
                "id": q.pk,
                "name": _name(q.membership),
                "place": q.place,
                "note": q.note,
                "mine": q.membership_id == membership_id,
            }
            for q in requests
        ],
        "driving": mine_driving,
        "seat": mine_seat,
        "searching": any(q.membership_id == membership_id for q in requests),
    }


def _text(data: dict, key: str, limit: int) -> str:
    value = str(data.get(key) or "").strip()
    if len(value) > limit:
        raise ValidationError({key: gettext("Höchstens {n} Zeichen.").format(n=limit)})
    return value


def _clean_offer(data: dict) -> dict:
    try:
        seats = int(data.get("seats") or 0)
    except (TypeError, ValueError):
        seats = 0
    if not 1 <= seats <= 8:
        raise ValidationError({"seats": gettext("Bitte 1 bis 8 freie Plätze angeben.")})
    departs = data.get("departs_at") or None
    if departs:
        try:
            departs = datetime.time.fromisoformat(str(departs))
        except ValueError as exc:
            raise ValidationError({"departs_at": gettext("Bitte eine Uhrzeit angeben.")}) from exc
    return {
        "seats": seats,
        "departs_at": departs,
        "meeting_point": _text(data, "meeting_point", 200),
        "note": _text(data, "note", 300),
    }


@transaction.atomic
def offer(club, event: Event, day: datetime.date, membership, data: dict) -> Ride:
    """Fahrt anbieten oder das eigene Angebot ändern."""
    check_day(club, event, day)
    values = _clean_offer(data)
    ride = (
        Ride.objects.select_for_update()
        .filter(organization=club, event=event, date=day, driver=membership)
        .first()
    )
    if ride is None:
        if RidePassenger.objects.filter(
            ride__event=event, ride__date=day, membership=membership
        ).exists():
            raise ValidationError(gettext("Du fährst schon bei jemandem mit."))
        ride = Ride(organization=club, event=event, date=day, driver=membership)
    elif values["seats"] < ride.passengers.count():
        raise ValidationError(
            {"seats": gettext("Es fahren schon mehr Personen mit, als Plätze angegeben sind.")}
        )
    for key, value in values.items():
        setattr(ride, key, value)
    ride.save()
    RideRequest.objects.filter(event=event, date=day, membership=membership).delete()
    return ride


def own_ride(club, event: Event, day: datetime.date, membership) -> Ride:
    ride = Ride.objects.filter(organization=club, event=event, date=day, driver=membership).first()
    if ride is None:
        raise ValidationError(gettext("Du bietest zu diesem Termin keine Fahrt an."))
    return ride


@transaction.atomic
def join(club, event: Event, ride_id: int, membership) -> Ride:
    ride = (
        Ride.objects.select_for_update().filter(organization=club, event=event, pk=ride_id).first()
    )
    if ride is None:
        raise ValidationError(gettext("Diese Fahrt gibt es nicht mehr."))
    check_day(club, event, ride.date)
    if ride.driver_id == membership.pk:
        raise ValidationError(gettext("Du fährst diese Fahrt selbst."))
    if Ride.objects.filter(event=event, date=ride.date, driver=membership).exists():
        raise ValidationError(gettext("Du bietest selbst eine Fahrt an."))
    if RidePassenger.objects.filter(
        ride__event=event, ride__date=ride.date, membership=membership
    ).exists():
        raise ValidationError(gettext("Du fährst schon bei jemandem mit."))
    if ride.passengers.count() >= ride.seats:
        raise ValidationError(gettext("In dieser Fahrt ist kein Platz mehr frei."))
    RidePassenger.objects.create(organization=club, ride=ride, membership=membership)
    RideRequest.objects.filter(event=event, date=ride.date, membership=membership).delete()
    return ride


def leave(club, event: Event, day: datetime.date, membership) -> None:
    RidePassenger.objects.filter(
        organization=club, ride__event=event, ride__date=day, membership=membership
    ).delete()


@transaction.atomic
def search(club, event: Event, day: datetime.date, membership, data: dict) -> RideRequest:
    check_day(club, event, day)
    if Ride.objects.filter(event=event, date=day, driver=membership).exists():
        raise ValidationError(gettext("Du bietest selbst eine Fahrt an."))
    if RidePassenger.objects.filter(
        ride__event=event, ride__date=day, membership=membership
    ).exists():
        raise ValidationError(gettext("Du fährst schon bei jemandem mit."))
    request, _ = RideRequest.objects.update_or_create(
        organization=club,
        event=event,
        date=day,
        membership=membership,
        defaults={"place": _text(data, "place", 200), "note": _text(data, "note", 300)},
    )
    return request


def stop_search(club, event: Event, day: datetime.date, membership) -> None:
    RideRequest.objects.filter(
        organization=club, event=event, date=day, membership=membership
    ).delete()


def mine(club, membership_id: int) -> list[dict]:
    """Eigene kommende Fahrten (als Fahrer oder Mitfahrer), für die Auskunft und Übersicht."""
    today = timezone.localdate()
    out = []
    for r in Ride.objects.filter(organization=club, date__gte=today, driver_id=membership_id):
        out.append({"event": r.event_id, "date": r.date, "role": "driver"})
    for p in RidePassenger.objects.filter(
        organization=club, ride__date__gte=today, membership_id=membership_id
    ).select_related("ride"):
        out.append({"event": p.ride.event_id, "date": p.ride.date, "role": "passenger"})
    return out
