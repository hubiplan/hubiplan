"""Welche eigenen Felder gelten für eine Einheit und einen Bereich?"""

from __future__ import annotations

from django.db.models import Q

from .models import FieldDefinition


def definitions_for(org):
    """Eigene Felder plus verbandsweite Felder des Dachverbands (bei Vereinen)."""
    q = Q(organization=org)
    if org.federation is not None:
        q |= Q(organization=org.federation, federation_wide=True)
    return FieldDefinition.objects.filter(q).select_related("organization")
