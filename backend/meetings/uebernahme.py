"""Vereinsübernahme: Besonderheiten der Versammlungen (core/uebernahme.py)."""

from core import uebernahme


def register() -> None:
    # Vertretene nach ihren Vertretern (Verweis auf die eigene Tabelle)
    uebernahme.register(
        "meetings.attendance", reihenfolge=lambda zeile: zeile.get("represented_by") is not None
    )
