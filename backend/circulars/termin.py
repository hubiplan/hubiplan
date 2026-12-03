"""Rundschreiben am Termin (Anmeldung bei ``events.anschluesse``)."""

from __future__ import annotations

from .from_event import can_circulate


def circular_links(event, viewer) -> dict:
    """Rundschreiben zu diesem Termin und ob man eines schreiben darf (Bearbeitende)."""
    if "circulars" not in (viewer.org.enabled_modules or []):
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
    from events import anschluesse

    anschluesse.register_editor_part("circulars", circular_links)
