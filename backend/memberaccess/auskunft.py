"""Anmeldekonten am Mitgliederzugang für die Auskunft (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft

from .models import PortalAccess


def own(membership) -> list:
    """Konten mit Zugang zu dieser Mitgliedschaft."""
    return [
        a.user
        for a in PortalAccess.objects.filter(membership=membership).select_related("user")
        if a.user
    ]


def others(membership, org_ids: list[int]) -> list:
    """Konten mit Zugang zu anderen Mitgliedschaften in diesen Einheiten."""
    return [
        a.user
        for a in PortalAccess.objects.filter(membership__organization_id__in=org_ids)
        .exclude(membership=membership)
        .select_related("user")
        if a.user
    ]


def register() -> None:
    auskunft.register_logins(own, others)
