"""Beitrag der Termine zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from members import loeschung

from .models import EventResponse


def traces(entry: loeschung.Loeschung) -> None:
    """Bemerkungen der Rückmeldungen leeren."""
    EventResponse.objects.filter(membership=entry.membership).update(note="")


def register() -> None:
    loeschung.register_trace_step("events", traces)
