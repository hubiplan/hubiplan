"""Versammlung ändern: Felder übernehmen und Statuswechsel prüfen, ohne HTTP."""

from __future__ import annotations

from django.utils.translation import gettext as _
from rest_framework.exceptions import ValidationError


def _check_times(starts_at, ends_at):
    if ends_at < starts_at:
        raise ValidationError({"ends_at": _("Das Ende liegt vor dem Beginn.")})


def apply(meeting, data: dict, kinds) -> dict:
    """Geprüfte Eingaben an Versammlung und Termin übernehmen und speichern.

    ``kinds`` sind die wählbaren Arten. Rückgabe: die Änderungen fürs Protokoll."""
    from audit.log import diff, snapshot

    from .models import Meeting

    before = snapshot(meeting)
    event = meeting.event
    if "kind" in data:
        kind = kinds.filter(pk=data["kind"]).first()
        if kind is None:
            raise ValidationError({"kind": _("Unbekannte Art.")})
        meeting.kind = kind
    if "title" in data:
        title = data["title"].strip()
        if not title:
            raise ValidationError({"title": _("Bitte einen Titel angeben.")})
        event.title = title
    for field in ("starts_at", "ends_at", "location", "address"):
        if field in data:
            setattr(event, field, data[field])
    _check_times(event.starts_at, event.ends_at)
    for field in ("chair", "minute_taker", "note"):
        if field in data:
            setattr(meeting, field, data[field])
    if "status" in data and data["status"] != meeting.status:
        allowed = {
            Meeting.Status.CANCELLED: {
                Meeting.Status.DRAFT,
                Meeting.Status.INVITED,
            },
            Meeting.Status.DRAFT: {Meeting.Status.CANCELLED},
            # Nach der Versammlung: Protokoll schreiben (V4)
            Meeting.Status.HELD: {Meeting.Status.DRAFT, Meeting.Status.INVITED},
        }
        if meeting.status not in allowed[data["status"]]:
            raise ValidationError({"status": _("Dieser Wechsel ist nicht möglich.")})
        meeting.status = data["status"]
        event.is_cancelled = meeting.status == Meeting.Status.CANCELLED
    event.save()
    changes = diff(before, snapshot(meeting))
    if changes and meeting.status == Meeting.Status.MINUTES:
        # Bestätigt wurde der alte Stand: Die Bestätigungen gelten nicht mehr
        meeting.chair_confirmed_by = meeting.taker_confirmed_by = None
        meeting.chair_confirmed_at = meeting.taker_confirmed_at = None
    meeting.version += 1
    meeting.save()
    return changes
