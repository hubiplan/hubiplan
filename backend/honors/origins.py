"""Auswahl der Herkunft für Würden."""

from __future__ import annotations

from organizations.models import Department, Organization


def origin_choices(org) -> list[Organization]:
    """Einheiten, aus denen ein Würdenträger kommen kann: die Untereinheiten im
    Datenbereich (z. B. Züge) und Vereine direkt darunter (beim Dachverband)."""
    units = list(Department.objects.filter(organization=org).order_by("sort_order", "name"))
    clubs = list(
        Organization.objects.filter(parent=org, type=Organization.Type.CLUB, is_active=True)
        .exclude(pk=org.pk)
        .order_by("name")
    )
    return units + clubs
