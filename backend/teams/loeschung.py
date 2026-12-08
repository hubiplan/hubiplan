"""Beitrag der Mannschaften zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from members import loeschung

from .models import TeamMember


def purge(entry: loeschung.Loeschung) -> None:
    """Mannschaften: Kaderplätze löschen."""
    TeamMember.objects.filter(membership=entry.membership).delete()


def register() -> None:
    loeschung.register_purge_step("teams", purge)
