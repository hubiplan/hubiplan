"""Vereinsübernahme: Besonderheiten der Wettbewerbe (core/uebernahme.py)."""

from core import uebernahme
from core.filecheck import sniff


def _mit_bild(obj, user) -> bool:
    """Ein Bildausschnitt ohne JPEG-Bild fällt weg."""
    return bool(obj.image) and sniff(bytes(obj.image)) == "image/jpeg"


def register() -> None:
    uebernahme.register("competitions.photosample", nachbearbeiten=_mit_bild)
