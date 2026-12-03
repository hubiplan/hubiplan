"""Erledigte Helferschichten für den Arbeitsstunden-Ersatzbeitrag (``billing/workhours.py``)."""

from __future__ import annotations

import datetime

from django.utils import timezone

from billing import workhours

from .models import ShiftAssignment


def shift_minutes(org, ids, start: datetime.date, end: datetime.date) -> dict[int, int]:
    """Geleistete Minuten je Mitgliedschaft aus erledigten Helferschichten im Zeitraum."""
    tz = timezone.get_current_timezone()
    since = datetime.datetime.combine(start, datetime.time.min, tzinfo=tz)
    until = datetime.datetime.combine(
        end + datetime.timedelta(days=1), datetime.time.min, tzinfo=tz
    )
    result: dict[int, int] = {}
    rows = ShiftAssignment.objects.filter(
        membership_id__in=ids,
        status=ShiftAssignment.Status.ACTIVE,
        done=True,
        shift__starts_at__gte=since,
        shift__starts_at__lt=until,
    ).values_list("membership_id", "shift__starts_at", "shift__ends_at")
    for membership_id, starts, ends in rows:
        minutes = max(int((ends - starts).total_seconds() // 60), 0)
        result[membership_id] = result.get(membership_id, 0) + minutes
    return result


def register() -> None:
    workhours.register_minutes("helpers", shift_minutes)
