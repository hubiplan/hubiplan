"""Beitrag der Meldungen zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from core.encfields import update_encrypted
from members import loeschung
from members.workflows import NAME_REMOVED

from .models import EntryPerson


def history(membership, org_ids: list[int]) -> dict[str, int]:
    """Namenskopien in den Meldungen ersetzen (Fachfrage FF-25)."""
    update_encrypted(
        EntryPerson.objects.filter(organization_id__in=org_ids, membership=membership),
        name=NAME_REMOVED,
    )
    return {}


def register() -> None:
    loeschung.register_history_step("entries", history)
