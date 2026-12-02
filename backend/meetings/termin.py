"""Versammlung am Termin (angemeldet bei ``events/anschluesse.py``)."""

from __future__ import annotations

from events import anschluesse

from .models import Meeting


def related(event, viewer, modules: set[str], perms: set[str]) -> dict:
    if "meetings" not in modules or "meetings.view" not in perms:
        return {}
    meeting = Meeting.objects.filter(event=event).first()
    return {
        "meeting": (
            {"id": meeting.pk, "status_label": meeting.get_status_display()} if meeting else None
        )
    }


def register() -> None:
    anschluesse.register_related("meetings", related)
