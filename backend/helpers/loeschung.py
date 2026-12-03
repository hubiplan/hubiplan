"""Beitrag der Helferdienste zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from core.encfields import update_encrypted
from members import loeschung
from members.workflows import NAME_PURGED

from .models import ShiftAssignment


def traces(entry: loeschung.Loeschung) -> None:
    """Name und Telefon in den Einteilungen leeren; der Dienst bleibt besetzt."""
    update_encrypted(
        ShiftAssignment.objects.filter(membership=entry.membership), name=NAME_PURGED, phone=""
    )


def register() -> None:
    loeschung.register_trace_step("helpers", traces)
