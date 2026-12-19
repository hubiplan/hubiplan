"""Vereinsübernahme: Besonderheiten der Orte (core/uebernahme.py)."""

from core import uebernahme


def register() -> None:
    # Gebäude vor ihren Räumen (Verweis auf die eigene Tabelle)
    uebernahme.register("places.place", reihenfolge=lambda zeile: zeile.get("parent") is not None)
