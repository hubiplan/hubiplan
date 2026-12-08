"""Offene Aufgaben der Termine unter „Zu erledigen“ (``members/open_tasks.py``)."""

from __future__ import annotations

import datetime

from django.utils import timezone
from django.utils.formats import date_format
from django.utils.translation import gettext

from access.catalog import (
    EVENTS_EDIT,
)
from access.modules import module_on
from members import open_tasks
from members.open_tasks import EVENT_DAYS, LIMIT
from organizations.models import Organization


def event_tasks(org: Organization, perms: set[str]) -> list[dict]:
    from django.db.models import Count, Q

    from events.models import Event, EventResponse

    if EVENTS_EDIT not in perms or not module_on(org, "events"):
        return []
    now = timezone.now()
    events = (
        Event.objects.filter(
            organization=org,
            department__isnull=True,
            rsvp_enabled=True,
            is_cancelled=False,
            starts_at__gte=now,
            starts_at__lte=now + datetime.timedelta(days=EVENT_DAYS),
        )
        .annotate(
            yes=Count("responses", filter=Q(responses__status=EventResponse.Status.YES)),
            no=Count("responses", filter=Q(responses__status=EventResponse.Status.NO)),
        )
        .order_by("starts_at")[:LIMIT]
    )
    local = timezone.localtime
    return [
        {
            "kind": "event",
            "kind_label": gettext("Rückmeldungen"),
            "title": e.title,
            "detail": gettext("am {date}: {yes} Zusagen, {no} Absagen").format(
                date=date_format(local(e.starts_at).date(), "SHORT_DATE_FORMAT", use_l10n=True),
                yes=e.yes,
                no=e.no,
            ),
            "created_at": e.starts_at,
            "link": f"/termine?termin={e.pk}&datum={local(e.starts_at):%Y-%m-%d}",
            "ref": e.pk,
        }
        for e in events
    ]


def register() -> None:
    open_tasks.register("events", 50, "events", event_tasks)
