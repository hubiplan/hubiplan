"""Beitrag der Belegungen zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from core.encfields import update_encrypted
from members import loeschung

from .models import Booking


def traces(entry: loeschung.Loeschung) -> None:
    """Notizen der Buchungen für das Mitglied leeren."""
    update_encrypted(Booking.objects.filter(member=entry.membership), note="")


def register() -> None:
    loeschung.register_trace_step("bookings", traces)
