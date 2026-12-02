"""Beitrag der Trainings zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from members import loeschung

from .services import forget_membership


def purge(entry: loeschung.Loeschung) -> None:
    """Training: Anwesenheit und Schießbuch entfallen."""
    forget_membership(entry.membership)


def register() -> None:
    loeschung.register_purge_step("training", purge)
