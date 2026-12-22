"""Prüfregeln der Datenbank, die mehrere Bereiche gleich brauchen."""

from django.db.models import CheckConstraint, Q


def member_or_staff(name: str) -> CheckConstraint:
    """Mitgliedschaft oder Beschäftigung, genau eins von beiden (``access/leads.py``)."""
    return CheckConstraint(
        condition=Q(membership__isnull=False, employment__isnull=True)
        | Q(membership__isnull=True, employment__isnull=False),
        name=name,
    )
