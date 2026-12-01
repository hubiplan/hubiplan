"""Anwesenheit in Versammlungen: Name einer Person und Bestätigung zurücknehmen."""

from __future__ import annotations


def unconfirm(meeting) -> None:
    """Geänderter Inhalt: Bestätigungen des Protokolls gelten nicht mehr."""
    if meeting.chair_confirmed_at or meeting.taker_confirmed_at:
        meeting.chair_confirmed_by = meeting.taker_confirmed_by = None
        meeting.chair_confirmed_at = meeting.taker_confirmed_at = None
        meeting.version += 1
        meeting.save()


def person_name(membership) -> str:
    person = membership.person
    if person.is_organization:
        return person.display_name
    return f"{person.first_name} {person.last_name}".strip()
