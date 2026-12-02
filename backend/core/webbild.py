"""Hochgeladene Bilder prüfen und für das Netz neu schreiben (groß und klein, ohne Metadaten).

Genutzt von Webseite, Galerie, Dokumenten, sozialen Medien und den Fotos der Würden."""

from __future__ import annotations

import io

from django.utils.translation import gettext
from PIL import Image, ImageOps
from rest_framework.exceptions import ValidationError

from core.filecheck import BILD_FEHLER, JPEG_FORMATS, heic_message, is_heic

MAX_BYTES = 15 * 1024 * 1024


MAX_PIXELS = 60_000_000


ALLOWED_FORMATS = {"PNG", "WEBP"} | JPEG_FORMATS


FULL_SIZE = 2000


SMALL_SIZE = 800


ORIGINAL_SIZE = 4000


def open_image(upload) -> Image.Image:
    if upload.size > MAX_BYTES:
        raise ValidationError({"file": gettext("Das Bild darf höchstens 15 MB groß sein.")})
    try:
        upload.seek(0)
        probe = Image.open(upload)
        if probe.format not in ALLOWED_FORMATS:
            raise ValidationError(
                {"file": gettext("Bitte ein JPEG-, PNG- oder WebP-Bild hochladen.")}
            )
        if probe.width * probe.height > MAX_PIXELS:
            raise ValidationError({"file": gettext("Das Bild hat zu viele Pixel.")})
        probe.verify()
        upload.seek(0)
        img = Image.open(upload)
        img.load()
    except ValidationError:
        raise
    except BILD_FEHLER as exc:
        upload.seek(0)
        if is_heic(upload.read(16)):
            raise ValidationError({"file": heic_message()}) from exc
        raise ValidationError({"file": gettext("Die Datei ist kein gültiges Bild.")}) from exc
    return ImageOps.exif_transpose(img)


def encode(img: Image.Image, size: int) -> tuple[bytes, str, int, int]:
    """Verkleinert und schreibt neu (ohne EXIF/GPS). Transparenz bleibt als PNG."""
    img = img.copy()
    img.thumbnail((size, size), Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    if img.mode in ("RGBA", "LA", "P"):
        img = img.convert("RGBA")
        img.save(buf, "PNG", optimize=True)
        return buf.getvalue(), "png", img.width, img.height
    img.convert("RGB").save(buf, "JPEG", quality=85, optimize=True, progressive=True)
    return buf.getvalue(), "jpg", img.width, img.height


def process_image(upload) -> tuple[bytes, str, int, int, bytes, str]:
    """Prüft das Bild und liefert groß und klein, neu geschrieben ohne Metadaten."""
    img = open_image(upload)
    full, ext, width, height = encode(img, FULL_SIZE)
    small, ext_small, _, _ = encode(img, SMALL_SIZE)
    return full, ext, width, height, small, ext_small
