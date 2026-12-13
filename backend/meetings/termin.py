"""Versammlung am Termin (angemeldet bei ``events/anschluesse.py``)."""

from __future__ import annotations

from django.utils.translation import gettext
from rest_framework import serializers

from audit.log import diff, record
from events import anschluesse

from .changes import event_snapshot, unconfirm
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


def changing(event):
    """Termin einer Versammlung ändern: Nach der Freigabe nicht mehr; im Protokoll stehen Titel,
    Zeit und Ort, bestätigt war also der alte Stand (Sicherheitsprüfung 13.12.2026, H-03)."""
    meeting = getattr(event, "meeting", None)
    if meeting is None:
        return None
    if meeting.status == Meeting.Status.DONE:
        raise serializers.ValidationError(
            {
                "detail": gettext(
                    "Das Protokoll ist freigegeben. Die Versammlung lässt sich nicht mehr ändern."
                )
            }
        )
    if meeting.status != Meeting.Status.MINUTES:
        return None
    before = event_snapshot(event)

    def after(event, user) -> None:
        moved = diff(before, event_snapshot(event))
        if not moved:
            return
        locked = Meeting.objects.select_for_update().get(pk=meeting.pk)
        unconfirm(locked)
        locked.version += 1
        locked.save()
        record(event.organization, user, "update", locked, moved)

    return after


def register() -> None:
    anschluesse.register_related("meetings", related)
    anschluesse.register_on_changing("meetings", changing)
