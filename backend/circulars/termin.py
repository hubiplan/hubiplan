"""Rundschreiben am Termin (Anmeldung bei ``events.anschluesse``)."""

from __future__ import annotations

from access.modules import module_on
from events import anschluesse

from .from_event import can_circulate


def circular_links(event, viewer) -> dict:
    """Rundschreiben zu diesem Termin und ob man eines schreiben darf (Bearbeitende)."""
    if not module_on(viewer.org, "circulars"):
        return {}
    allowed = "circulars.edit" in viewer.perms and viewer.owns(event) and can_circulate(event)
    rows = event.circulars.filter(organization=viewer.org, department=viewer.department).order_by(
        "-created_at", "-pk"
    )
    return {
        "can_circular": allowed,
        "circulars": [
            {
                "id": c.pk,
                "subject": c.subject,
                "status": c.status,
                "status_label": c.get_status_display(),
                "sent_at": c.sent_at,
            }
            for c in rows[:20]
        ],
    }


def register() -> None:

    anschluesse.register_editor_part("circulars", circular_links)
