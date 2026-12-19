"""Anlasskarten oben in „Zu tun“ der App (Teile aus Konzept C, 19.12.2026).

Statt fester Arbeitsplätze je Amt zeigt die App, was heute ansteht: Termine der Einheit, die
heute noch laufen oder kommen, mit dem Schritt, den die Rechte erlauben (Termin öffnen,
Versammlung leiten, Einlass, Kasse). Gibt es keinen Schritt, gibt es keine Karte. Ältere Apps
fragen das nicht ab.
"""

from __future__ import annotations

import datetime

from django.core.exceptions import ObjectDoesNotExist
from django.utils import timezone

from access.catalog import EVENTS_EDIT, EVENTS_VIEW, FINANCE_EDIT, REGISTRATIONS_VIEW
from access.modules import module_on
from events import services as event_services
from events.models import Event
from events.recurrence import occurrences
from organizations.models import Organization
from registrations import services as registration_services

# Mehr als drei Karten verdrängen „Zu erledigen“ vom ersten Bildschirm
HOECHSTENS = 3


def _meeting_id(event: Event) -> int | None:
    try:
        return event.meeting.pk
    except ObjectDoesNotExist:  # kein Versammlungstermin
        return None


def heute(user, org: Organization, perms: set[str]) -> list[dict]:
    """Termine der Einheit, die heute noch laufen oder beginnen, mit den erlaubten Schritten."""
    if org.type not in (Organization.Type.CLUB, Organization.Type.FEDERATION):
        return []
    if not module_on(org, "events") or not perms & {EVENTS_VIEW, EVENTS_EDIT}:
        return []
    now = timezone.now()
    tag = timezone.localtime(now).date()
    ende = timezone.make_aware(
        datetime.datetime.combine(tag + datetime.timedelta(days=1), datetime.time())
    )
    viewer = event_services.org_viewer(user, org, perms)
    meetings = module_on(org, "meetings") and "meetings.edit" in perms
    anmeldung = registration_services.module_on(org) and REGISTRATIONS_VIEW in perms
    # Kasse: Quittungen im Kassenbuch; Abendkasse am Einlass schreibt Rechnungen
    kasse = module_on(org, "finance") and FINANCE_EDIT in perms
    items: list[dict] = []
    for occ in occurrences(viewer.events(), now, ende):
        event = occ.event
        # Nur der eigene Kalender: Termine von Untereinheiten und aus dem Verbund nicht
        if occ.is_cancelled or not viewer.owns(event) or event.department_id is not None:
            continue
        laeuft = occ.starts_at <= now or (
            event.all_day and timezone.localtime(occ.starts_at).date() <= tag
        )
        meeting = _meeting_id(event) if meetings else None
        einlass = anmeldung and registration_services.setup_of(event) is not None
        items.append(
            {
                "kind": "meeting" if meeting else "event",
                "title": event.title,
                "event_id": event.pk,
                "starts_at": occ.starts_at,
                "ends_at": occ.ends_at,
                # Serien: welcher Einzeltermin (wie ``original_start`` der Terminliste)
                "original_start": occ.original_start if event.is_series else None,
                "all_day": event.all_day,
                "running": laeuft,
                "meeting_id": meeting,
                "checkin": einlass,
                # Abendkasse am Einlass oder Quittungen: am Fest, nicht bei jedem Training
                "till": kasse and (einlass or event.visibility == Event.Visibility.PUBLIC),
            }
        )
        if len(items) >= HOECHSTENS:
            break
    return items
