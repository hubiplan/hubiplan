"""Vereinsübernahme: Besonderheiten der Webseite (core/uebernahme.py)."""

from core import uebernahme


def register() -> None:
    # Oberalben zuerst, damit Unteralben ihr Oberalbum finden
    uebernahme.register(
        "website.galleryalbum", reihenfolge=lambda zeile: zeile.get("parent") is not None
    )
