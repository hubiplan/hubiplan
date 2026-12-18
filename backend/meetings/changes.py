"""Versammlung ändern: Felder übernehmen und Statuswechsel prüfen, ohne HTTP."""

from __future__ import annotations

from django.utils.translation import gettext as _
from rest_framework.exceptions import ValidationError

from audit.log import snapshot
from events import aenderung

MAX_AGENDA = 60


def _check_times(starts_at, ends_at):
    if ends_at < starts_at:
        raise ValidationError({"ends_at": _("Das Ende liegt vor dem Beginn.")})


# Felder des Termins, die das Protokoll nennt
EVENT_FIELDS = ("title", "starts_at", "ends_at", "location", "address")


def event_snapshot(event) -> dict:
    names = {str(event._meta.get_field(f).verbose_name) for f in EVENT_FIELDS}
    return {f"Termin: {k}": v for k, v in snapshot(event).items() if k in names}


def unconfirm(meeting) -> None:
    """Bestätigungen des Protokolls zurücknehmen (ohne Speichern)."""
    meeting.chair_confirmed_by = meeting.taker_confirmed_by = None
    meeting.chair_confirmed_at = meeting.taker_confirmed_at = None


def apply(meeting, data: dict, kinds, user=None) -> dict:
    """Geprüfte Eingaben an Versammlung und Termin übernehmen und speichern.

    ``kinds`` sind die wählbaren Arten. Rückgabe: die Änderungen fürs Protokoll."""
    from audit.log import diff, snapshot

    from .models import Meeting

    event = meeting.event
    vorher = aenderung.merke(event)
    # Der Termin gehört zur Versammlung: Titel, Zeit und Ort stehen im Protokoll. Ändert sich
    # davon etwas, gelten Bestätigungen und Protokolleintrag wie bei der Versammlung selbst
    # (Sicherheitsprüfung 13.12.2026, H-03)
    before = {**snapshot(meeting), **event_snapshot(event)}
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
    aenderung.geaendert(event, vorher, user)
    changes = diff(before, {**snapshot(meeting), **event_snapshot(event)})
    if changes and meeting.status == Meeting.Status.MINUTES:
        # Bestätigt wurde der alte Stand: Die Bestätigungen gelten nicht mehr
        unconfirm(meeting)
    meeting.version += 1
    meeting.save()
    return changes


def save_agenda(meeting, items: list) -> None:
    """Tagesordnung als Ganzes speichern: Punkte in der gesendeten Reihenfolge, fehlende
    entfallen."""
    from .models import AgendaItem, renumber

    existing = {a.pk: a for a in meeting.agenda.all()}
    keep = set()
    for position, entry in enumerate(items, start=1):
        item = existing.get(entry.get("id")) if entry.get("id") else None
        if item is None:
            item = AgendaItem(organization=meeting.organization, meeting=meeting)
        title = entry["title"].strip()
        if not title:
            raise ValidationError({"items": _("Jeder Punkt braucht einen Titel.")})
        item.position = position
        item.level = entry["level"]
        item.title = title
        item.description = entry.get("description", item.description or "")
        item.type = entry.get("type", item.type or AgendaItem.Type.OTHER)
        item.save()
        keep.add(item.pk)
    meeting.agenda.exclude(pk__in=keep).delete()
    renumber(meeting)
    meeting.version += 1
    meeting.save(update_fields=["version", "updated_at"])


def _resolution(scope, meeting, item, entry, existing):
    from django.shortcuts import get_object_or_404

    from .attendance import person_name
    from .models import Resolution

    r = existing.get(entry.get("id")) if entry.get("id") else None
    if r is None:
        r = Resolution(organization=scope.org, meeting=meeting, agenda_item=item)
    r.kind = entry.get("kind", r.kind or Resolution.Kind.RESOLUTION)
    r.text = (entry.get("text") or "").strip()
    r.office = (entry.get("office") or "").strip()
    r.elected_name = (entry.get("elected_name") or "").strip()
    r.elected = None
    if entry.get("elected"):
        from members.models import Membership

        r.elected = get_object_or_404(
            Membership.objects.filter(organization=scope.org).select_related("person"),
            pk=entry["elected"],
        )
        if not r.elected_name:
            r.elected_name = person_name(r.elected)
    if r.kind == Resolution.Kind.ELECTION:
        if not r.office or not r.elected_name:
            raise ValidationError(
                {"resolutions": _("Bei einer Wahl bitte Amt und gewählte Person angeben.")}
            )
        if not r.text:
            r.text = _("Wahl: {office}").format(office=r.office)
    elif not r.text:
        raise ValidationError({"resolutions": _("Jeder Beschluss braucht einen Text.")})
    r.unanimous = bool(entry.get("unanimous"))
    for field in ("votes_yes", "votes_no", "votes_abstain"):
        setattr(r, field, None if r.unanimous else entry.get(field))
    r.result = entry.get("result", r.result or Resolution.Result.ACCEPTED)
    if r.unanimous:
        r.result = Resolution.Result.ACCEPTED
    return r


def save_minutes(scope, user, meeting, data: dict) -> None:
    """Protokoll als Ganzes speichern: Text je Punkt, Beschlüsse und Wahlen. Bestätigungen
    gelten danach nicht mehr."""
    from audit.log import diff, record, snapshot

    from .models import Meeting

    before = snapshot(meeting)
    items = {a.pk: a for a in meeting.agenda.all()}
    existing = {r.pk: r for r in meeting.resolutions.all()}
    keep = set()
    for entry in data["items"]:
        item = items.get(entry["id"])
        if item is None:
            raise ValidationError({"items": _("Unbekannter Tagesordnungspunkt.")})
        if "minutes" in entry:
            item.minutes = entry["minutes"]
            item.save(update_fields=["minutes"])
        if "resolutions" not in entry:
            keep.update(r.pk for r in existing.values() if r.agenda_item_id == item.pk)
            continue
        for position, raw in enumerate(entry["resolutions"], start=1):
            r = _resolution(scope, meeting, item, raw, existing)
            if r.pk and r.agenda_item_id != item.pk:
                raise ValidationError({"resolutions": _("Unbekannter Beschluss.")})
            r.position = position
            r.save()
            keep.add(r.pk)
    touched = {e["id"] for e in data["items"]}
    keep.update(r.pk for r in existing.values() if r.agenda_item_id not in touched)
    meeting.resolutions.exclude(pk__in=keep).delete()
    for field in ("chair", "minute_taker"):
        if field in data:
            setattr(meeting, field, data[field].strip())
    meeting.status = Meeting.Status.MINUTES
    # Geänderter Inhalt: Bestätigungen gelten nicht mehr
    meeting.chair_confirmed_by = meeting.taker_confirmed_by = None
    meeting.chair_confirmed_at = meeting.taker_confirmed_at = None
    meeting.version += 1
    meeting.save()
    changes = diff(before, snapshot(meeting))
    changes[_("Protokoll")] = [None, _("bearbeitet")]
    record(scope.org, user, "update", meeting, changes)


def decide_motion(org, user, meeting, item, accept: bool, reply) -> None:
    """Antrag in die Tagesordnung aufnehmen oder mit Begründung ablehnen."""
    from django.utils import timezone

    from audit.log import record

    from .models import AgendaItem, Motion, renumber

    reply = (reply or "").strip()
    if accept:
        if meeting.agenda.count() >= MAX_AGENDA:
            raise ValidationError({"detail": _("Zu viele Tagesordnungspunkte.")})
        last = meeting.agenda.order_by("-position").first()
        agenda = AgendaItem.objects.create(
            organization=org,
            meeting=meeting,
            position=(last.position + 1) if last else 1,
            title=_("Antrag von {name}: {title}").format(name=item.name, title=item.title)[:300],
            description=item.text,
            type=AgendaItem.Type.RESOLUTION,
        )
        renumber(meeting)
        item.status = Motion.Status.ACCEPTED
        item.agenda_item = agenda
        meeting.version += 1
        meeting.save(update_fields=["version", "updated_at"])
    else:
        if not reply:
            raise ValidationError({"reply": _("Bitte eine Begründung angeben.")})
        item.status = Motion.Status.REJECTED
    item.reply = reply
    item.decided_by = user
    item.decided_at = timezone.now()
    item.save()
    record(
        org,
        user,
        "update",
        meeting,
        {
            _("Antrag {title}").format(title=item.title): [
                Motion.Status.SUBMITTED.label,
                item.get_status_display(),
            ]
        },
    )
