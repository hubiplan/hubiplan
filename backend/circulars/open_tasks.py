"""Offene Aufgaben der Rundschreiben unter „Zu erledigen“ (``members/open_tasks.py``)."""

from __future__ import annotations

import datetime

from django.utils import timezone
from django.utils.formats import date_format
from django.utils.translation import gettext

from access.catalog import (
    CIRCULARS_EDIT,
)
from members import open_tasks
from members.open_tasks import DRAFT_DAYS, LIMIT
from organizations.models import Organization


def circular_tasks(user, org: Organization, perms: set[str]) -> list[dict]:
    """Eigene Rundschreiben-Entwürfe, die seit einer Woche liegen (Menüprüfung M-13)."""
    from circulars.models import Circular

    if CIRCULARS_EDIT not in perms or org.type not in ("club", "federation"):
        return []
    old = timezone.now() - datetime.timedelta(days=DRAFT_DAYS)
    drafts = Circular.objects.filter(
        organization=org,
        department__isnull=True,
        status=Circular.Status.DRAFT,
        created_by=user,
        updated_at__lt=old,
        # Muster der Verteiler sind keine echten Entwürfe, sie werden nie versendet
        list_pattern__isnull=True,
    ).order_by("updated_at")[:LIMIT]
    return [
        {
            "kind": "circular_draft",
            "kind_label": gettext("Rundschreiben"),
            "title": c.subject or gettext("Entwurf ohne Betreff"),
            "detail": gettext("Entwurf seit {date} unverändert").format(
                date=date_format(
                    timezone.localtime(c.updated_at).date(), "SHORT_DATE_FORMAT", use_l10n=True
                )
            ),
            "created_at": c.updated_at,
            "link": f"/rundschreiben/{c.pk}",
            "ref": c.pk,
        }
        for c in drafts
    ]


def register() -> None:
    open_tasks.register("circulars", 90, "circulars", circular_tasks, with_user=True)
