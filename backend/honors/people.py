"""Wer als Mitglied der Einheit in der Chronik verknüpft werden darf."""

from __future__ import annotations

from members.models import Membership


def member_person_ids(org) -> set[int]:
    return set(
        Membership.objects.filter(organization=org, purged_at__isnull=True).values_list(
            "person_id", flat=True
        )
    )
