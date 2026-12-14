"""Beitrag der Mannschaften zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from members import loeschung

from .models import AvailabilityAnswer, MatchReply, MatchSquad, MatchVote, TeamMember


def purge(entry: loeschung.Loeschung) -> None:
    """Mannschaften: Kaderplätze, Zu- und Absagen, Verfügbarkeit, Stimmen und Nominierungen
    löschen."""
    AvailabilityAnswer.objects.filter(membership=entry.membership).delete()
    MatchVote.objects.filter(voter=entry.membership).delete()
    MatchVote.objects.filter(player=entry.membership).delete()
    MatchReply.objects.filter(membership=entry.membership).delete()
    MatchSquad.objects.filter(membership=entry.membership).delete()
    TeamMember.objects.filter(membership=entry.membership).delete()


def register() -> None:
    loeschung.register_purge_step("teams", purge)
