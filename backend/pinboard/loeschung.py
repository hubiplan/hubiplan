"""Beitrag der Pinnwand zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from members import loeschung

from .models import NoticeSeen


def traces(entry: loeschung.Loeschung) -> None:
    """Lesestand löschen."""
    NoticeSeen.objects.filter(membership=entry.membership).delete()


def register() -> None:
    loeschung.register_trace_step("pinboard", traces)
