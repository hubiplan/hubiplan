"""Offene Aufgaben der Belegung unter „Zu erledigen“ (``members/open_tasks.py``)."""

from __future__ import annotations

from django.utils import timezone
from django.utils.formats import date_format
from django.utils.translation import gettext

from access.modules import active_modules
from members import open_tasks
from members.open_tasks import LIMIT
from organizations.models import Organization
from todos.access import Scope


def booking_tasks(org: Organization, perms: set[str]) -> list[dict]:
    """Offene Belegungsanfragen, die diese Person freigeben darf (Menüprüfung M-13)."""
    from bookings import access
    from bookings.models import Booking

    if org.type not in ("club", "federation") or not access.MODULES & active_modules(org):
        return []
    scope = Scope(org, None, perms)
    if not access.kinds(scope):
        return []
    pending = [
        b
        for b in Booking.objects.filter(
            organization=org,
            department__isnull=True,
            item__in=access.items(scope),
            status=Booking.Status.REQUESTED,
        )
        .select_related("item")
        .order_by("starts_at")[:LIMIT]
        if access.can_manage(scope, b.item)
    ]
    local = timezone.localtime
    return [
        {
            "kind": "booking",
            "kind_label": gettext("Belegungsanfrage"),
            "title": b.item.title,
            "detail": gettext("am {date} angefragt").format(
                date=date_format(local(b.starts_at).date(), "SHORT_DATE_FORMAT", use_l10n=True)
            ),
            "created_at": b.created_at,
            "link": f"/belegung?ab={local(b.starts_at):%Y-%m-%d}",
            "ref": b.pk,
        }
        for b in pending
    ]


def register() -> None:
    open_tasks.register("bookings", 70, "bookings", booking_tasks)
