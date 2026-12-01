"""Foto einer Regentschaft entfernen."""

from __future__ import annotations

from django.db import transaction

from .models import ReignPhoto


def _remove_photo(photo: ReignPhoto) -> None:
    files = [photo.file, photo.small]
    photo.delete()

    def _remove():
        for f in files:
            if f.name:
                f.storage.delete(f.name)

    transaction.on_commit(_remove)
