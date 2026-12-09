"""Beitrag der Termine zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from members import loeschung

from .models import EventResponse, Ride, RidePassenger, RideRequest


def traces(entry: loeschung.Loeschung) -> None:
    """Bemerkungen der Rückmeldungen leeren; Fahrgemeinschaften (Angebote mit Treffpunkt,
    Mitfahrten, Gesuche) des Mitglieds löschen."""
    EventResponse.objects.filter(membership=entry.membership).update(note="")
    RidePassenger.objects.filter(membership=entry.membership).delete()
    RideRequest.objects.filter(membership=entry.membership).delete()
    Ride.objects.filter(driver=entry.membership).delete()


def register() -> None:
    loeschung.register_trace_step("events", traces)
