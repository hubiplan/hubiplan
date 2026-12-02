"""Wettbewerbe am Termin: ziehen mit, wenn der Termin verschoben wird.

Angemeldet bei ``events/anschluesse.py``.
"""

from __future__ import annotations

import datetime

from django.utils import timezone

from audit.log import diff, record, snapshot
from events import anschluesse
from events.models import Event

from .models import Competition


def event_date(event: Event) -> datetime.date:
    return timezone.localtime(event.starts_at).date()


def follow_event(user, event: Event) -> int:
    """Termin verschoben: verknüpfte Wettbewerbe ziehen mit, außer abgeschlossene
    (deren Datum ist das tatsächliche). Gibt die Zahl der angepassten zurück."""
    day = event_date(event)
    moved = 0
    for comp in (
        Competition.objects.filter(organization_id=event.organization_id, event=event)
        .exclude(date=day)
        .exclude(status=Competition.Status.FINAL)
    ):
        before = snapshot(comp)
        comp.date = day
        comp.save(update_fields=["date", "updated_at"])
        record(comp.organization, user, "update", comp, diff(before, snapshot(comp)))
        moved += 1
    return moved


def register() -> None:
    anschluesse.register_on_moved("competitions", follow_event)
