"""Vereinsübernahme: Besonderheiten der Belegung (core/uebernahme.py)."""

from core import uebernahme

from .models import Booking
from .services import rebuild


def _neu_ausrechnen(neue_ids) -> None:
    """Belegungen werden nicht übertragen, sondern neu ausgerechnet."""
    for booking in Booking.objects.filter(pk__in=list(neue_ids)).select_related("item"):
        rebuild(booking, strict=False)


def register() -> None:
    uebernahme.register("bookings.booking", danach=_neu_ausrechnen)
