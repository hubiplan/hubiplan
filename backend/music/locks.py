"""Sperre für „Rückgängig“ (``changes/tracking.py``): Eine Ausgabe, die zu einer
Auftrittsabrechnung gehört, bleibt. Angemeldet in ``apps.py``."""

from __future__ import annotations

from changes import tracking


def booking(booking_id: int) -> str:
    from .models import PerformanceExpense

    if PerformanceExpense._base_manager.filter(booking_id=booking_id).exists():
        return "Die Ausgabe gehört zu einer Auftrittsabrechnung."
    return ""


def register() -> None:
    tracking.register_booking_owner(booking)
