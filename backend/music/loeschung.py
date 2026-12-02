"""Beitrag der Musik zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from core.encfields import update_encrypted
from members import loeschung
from members.workflows import NAME_PURGED

from .models import Musician


def traces(entry: loeschung.Loeschung) -> None:
    """Noten: Name und Kontakt des Musikers leeren, Musiker inaktiv (Sicherheitsprüfung
    29.11.2026, M-14)."""
    update_encrypted(
        Musician.objects.filter(membership=entry.membership),
        name=NAME_PURGED,
        contact="",
        guest_email="",
    )
    Musician.objects.filter(membership=entry.membership).update(active=False)


def register() -> None:
    loeschung.register_trace_step("music", traces)
