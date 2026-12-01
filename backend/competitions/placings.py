"""Platzierungen bei fremden Wettbewerben eintragen."""

from __future__ import annotations

from .models import Competition


def set_placing(org, user, comp, scoring, target: dict, place, value, note: str):
    """Platz und Wert des Ausrichters eintragen oder, wenn alles leer ist, entfernen.

    Rückgabe: die Platzierung oder ``None``, wenn es keine mehr gibt."""
    from audit.log import diff, record, snapshot

    from .models import Placing

    existing = Placing.objects.filter(scoring=scoring, **target).first()
    if place is None and value is None and not note:
        if existing:
            record(org, user, "delete", existing, diff(snapshot(existing), {}))
            existing.delete()
        return None
    before = snapshot(existing) if existing else {}
    if existing is None:
        existing = Placing(organization=org, scoring=scoring, **target)
    existing.place = place
    existing.value = value
    existing.note = note
    existing.save()
    changes = diff(before, snapshot(existing))
    if changes:
        record(org, user, "update" if before else "create", existing, changes)
    if comp.status == Competition.Status.PREPARATION:
        comp.status = Competition.Status.RUNNING
        comp.save(update_fields=["status", "updated_at"])
    return existing
