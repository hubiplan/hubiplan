"""Beitrag der Rundschreiben zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from core.encfields import update_encrypted
from members import loeschung

from .models import CircularRecipient


def traces(entry: loeschung.Loeschung) -> None:
    """Name, Mail, Anschrift und Platzhalterwerte der Empfängerzeilen leeren; der Zustellstand
    bleibt (Zahlen des Rundschreibens)."""
    update_encrypted(
        CircularRecipient.objects.filter(membership=entry.membership),
        first_name="",
        last_name="",
        email="",
        address="",
        values={},
    )


def register() -> None:
    loeschung.register_trace_step("circulars", traces)
