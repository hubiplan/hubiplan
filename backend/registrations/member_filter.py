"""Abfragebaustein: Anmeldungen, die zu einem Mitglied gehören."""

from __future__ import annotations


def models_q_member(member_id: int):
    from django.db.models import Q

    return Q(membership_id=member_id) | Q(participants__membership_id=member_id)
