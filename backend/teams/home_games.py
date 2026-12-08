"""Heimspiele belegen Halle oder Platz (Modul „Belegung“, docs/mannschaften.md).

Hat eine Mannschaft eine Heimspielstätte, bekommt jedes kommende Heimspiel eine Buchung dieser
Anlage am Termin des Spiels. Verlegung und Absage folgen dem Termin von selbst
(``bookings.signals``); wieder angesetzte, neu nach Hause verlegte oder gelöschte Spiele zieht
``sync`` nach. Ist die Anlage zur Spielzeit schon belegt, bleibt die Buchung unbestätigt und steht
in der Belegung zur Prüfung, wie bei einem verlegten Termin. Braucht die Anlage eine Freigabe,
ist die Buchung eine Anfrage.

Angefasst werden nur Buchungen der Heimspielstätte; was sonst am Termin hängt (etwa das
Vereinsheim für die Feier danach), bleibt, wie es ist.
"""

from __future__ import annotations

from django.db.models import Q
from django.utils import timezone
from django.utils.translation import gettext as _
from rest_framework.exceptions import ValidationError

from access.modules import module_on
from bookings import services as bookings
from bookings.models import Booking
from bookings.rules import rules_of
from materials.models import MaterialItem

from .models import Match, Team

MODULE = "bookings"
ACTIVE = (Booking.Status.REQUESTED, Booking.Status.CONFIRMED)


def available(org) -> bool:
    return module_on(org, MODULE)


def venues(org):
    """Anlagen mit Buchungskalender, die als Heimspielstätte in Frage kommen."""
    return (
        MaterialItem.objects.filter(
            organization=org,
            kind="facility",
            deleted_at__isnull=True,
            booking_rules__enabled=True,
        )
        .exclude(condition="retired")
        .order_by("pk")
    )


def venue_choices(org) -> list[dict]:
    if not available(org):
        return []
    rows = [{"id": item.pk, "name": item.title} for item in venues(org)]
    return sorted(rows, key=lambda r: r["name"].lower())


def check_venue(org, raw) -> MaterialItem | None:
    """Eingabe „Heimspielstätte“ prüfen; leer heißt keine."""
    if raw in (None, ""):
        return None
    item = venues(org).filter(pk=raw if str(raw).isdigit() else 0).first()
    if item is None or not available(org):
        raise ValidationError({"home_venue": _("Diese Anlage lässt sich nicht buchen.")})
    return item


def _wanted(match: Match) -> bool:
    team = match.team
    return bool(
        team.home_venue_id
        and available(team.organization)
        and match.venue == Match.Venue.HOME
        and match.status != Match.Status.CANCELLED
        and not match.event.is_cancelled
    )


def _cancel(booking: Booking) -> None:
    booking.status = Booking.Status.CANCELLED
    booking.version += 1
    booking.save(update_fields=["status", "version", "updated_at"])
    bookings.rebuild(booking, strict=False)


def _create(match: Match, user) -> Booking:
    item = match.team.home_venue
    event = match.event
    confirmed = not rules_of(item)["approval"]
    booking = Booking(
        organization=match.organization,
        department_id=item.department_id,
        item=item,
        title=event.title,
        event=event,
        status=Booking.Status.CONFIRMED if confirmed else Booking.Status.REQUESTED,
        visibility=(
            Booking.Visibility.MEMBERS if match.team.matches_public else Booking.Visibility.BOARD
        ),
        booked_by=user,
        decided_by=user if confirmed else None,
        decided_at=timezone.now() if confirmed else None,
    )
    bookings.copy_times(booking, event)
    booking.save()
    # Schon belegt: Buchung bleibt, aber unbestätigt und „zur Prüfung“ in der Belegung
    bookings.rebuild(booking, strict=False)
    return booking


def sync(match: Match, user=None, *, drop: int | None = None) -> None:
    """Buchung der Heimspielstätte an den Stand des Spiels anpassen. ``drop``: Anlage, deren
    Buchung wegfällt (bisherige Heimspielstätte nach einem Wechsel)."""
    if match.event.ends_at <= timezone.now():
        return  # Vergangenes bleibt, wie es war
    venue_id = match.team.home_venue_id
    items = {pk for pk in (venue_id, drop) if pk}
    if not items:
        return
    current = list(
        Booking.objects.filter(event_id=match.event_id, item_id__in=items, status__in=ACTIVE)
    )
    wanted = _wanted(match)
    for booking in current:
        if not wanted or booking.item_id != venue_id:
            _cancel(booking)
    if wanted and not any(b.item_id == venue_id for b in current):
        _create(match, user)


def release(match: Match) -> None:
    """Vor dem Löschen eines Spiels: Buchung der Heimspielstätte stornieren."""
    for booking in Booking.objects.filter(
        event_id=match.event_id, status__in=ACTIVE, item_id=match.team.home_venue_id
    ):
        _cancel(booking)


def release_team(team: Team) -> None:
    """Vor dem Löschen einer Mannschaft: Buchungen ihrer Heimspiele stornieren."""
    if not team.home_venue_id:
        return
    for booking in Booking.objects.filter(
        event__team_match__team=team, item_id=team.home_venue_id, status__in=ACTIVE
    ):
        _cancel(booking)


def resync_team(team: Team, user, *, drop: int | None = None) -> None:
    """Nach geänderter Heimspielstätte: alle kommenden Spiele nachziehen."""
    for match in Match.objects.filter(
        Q(event__ends_at__gt=timezone.now()), team=team
    ).select_related("event", "team__home_venue", "team__organization"):
        sync(match, user, drop=drop)


def booking_data(match: Match) -> dict | None:
    """Stand der Buchung für das Spiel (für Trainer und Verwaltung)."""
    if not match.team.home_venue_id or match.venue != Match.Venue.HOME:
        return None
    booking = (
        Booking.objects.filter(event_id=match.event_id, item_id=match.team.home_venue_id)
        .order_by("-pk")
        .first()
    )
    if booking is None:
        return None
    if booking.status == Booking.Status.CONFIRMED and not booking.needs_review:
        state = "booked"
    elif booking.status in ACTIVE:
        state = "pending"
    else:
        state = "cancelled"
    return {"id": booking.pk, "item": match.team.home_venue.title, "state": state}
