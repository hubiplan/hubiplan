"""Offene Aufgaben der Webseite unter „Zu erledigen“ (``members/open_tasks.py``)."""

from __future__ import annotations

from django.utils.translation import gettext, ngettext

from access.catalog import (
    WEBSITE_EDIT,
)
from access.modules import module_on
from members import open_tasks
from organizations.models import Organization


def website_tasks(org: Organization, perms: set[str]) -> list[dict]:
    """Zurückgehaltene Nachrichten aus dem Kontaktformular (Menüprüfung M-13)."""
    from website.contact_models import HeldMessage

    if WEBSITE_EDIT not in perms or not module_on(org, "website"):
        return []
    held = HeldMessage.objects.filter(organization=org)
    n = held.count()
    if not n:
        return []
    first = held.order_by("created_at").values_list("created_at", flat=True).first()
    return [
        {
            "kind": "contact_held",
            "kind_label": gettext("Kontaktformular"),
            "title": ngettext(
                "{n} Nachricht wartet auf Freigabe", "{n} Nachrichten warten auf Freigabe", n
            ).format(n=n),
            "detail": gettext("wird nach 7 Tagen gelöscht"),
            "created_at": first,
            "link": "/webseite/kontakt",
        }
    ]


def register() -> None:
    open_tasks.register("website", 80, "website", website_tasks)
