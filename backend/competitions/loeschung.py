"""Beitrag der Wettbewerbe zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from core.encfields import update_encrypted
from members import loeschung
from members.workflows import NAME_REMOVED

from .models import AwardGrant, Prize, ShootOffEntry, Starter


def history(membership, org_ids: list[int]) -> dict[str, int]:
    """Auszeichnungen ohne Person und Namen; die Namenskopien in Startern, Stechen und Preisen
    werden ersetzt (Fachfrage FF-25, Gesamtaudit 15.11., PF-05)."""
    counts = {
        "Wettbewerbe": update_encrypted(
            AwardGrant.objects.filter(organization_id__in=org_ids, membership=membership),
            membership=None,
            name=NAME_REMOVED,
        )
    }
    in_orgs = {"organization_id__in": org_ids, "membership": membership}
    update_encrypted(Starter.objects.filter(**in_orgs), name=NAME_REMOVED)
    update_encrypted(ShootOffEntry.objects.filter(**in_orgs), name=NAME_REMOVED)
    update_encrypted(
        Prize.objects.filter(organization_id__in=org_ids, winner__membership=membership),
        winner_name=NAME_REMOVED,
    )
    return counts


def register() -> None:
    loeschung.register_history_step("competitions", history)
