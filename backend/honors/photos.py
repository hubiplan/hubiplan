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


def delete_dignity(org, user, instance, reigns: list) -> None:
    """Würde samt ihren Regentschaften und deren Fotos löschen und das festhalten."""
    from audit.log import diff, record, snapshot

    for reign in reigns:
        record(org, user, "delete", reign, diff(snapshot(reign), {}))
        photo = getattr(reign, "photo", None)
        if photo is not None:
            _remove_photo(photo)
        reign.delete()
    record(org, user, "delete", instance, diff(snapshot(instance), {}))
    instance.delete()
