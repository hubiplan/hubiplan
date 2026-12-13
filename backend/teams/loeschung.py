"""Beitrag der Mannschaften zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from members import loeschung

from .models import AvailabilityAnswer, MatchReply, MatchSquad, TeamMember


def purge(entry: loeschung.Loeschung) -> None:
    """Mannschaften: Kaderplätze, Zu- und Absagen, Verfügbarkeit und Nominierungen löschen."""
    AvailabilityAnswer.objects.filter(membership=entry.membership).delete()
    MatchReply.objects.filter(membership=entry.membership).delete()
    MatchSquad.objects.filter(membership=entry.membership).delete()
    TeamMember.objects.filter(membership=entry.membership).delete()


def register() -> None:
    loeschung.register_purge_step("teams", purge)
