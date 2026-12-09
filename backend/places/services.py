"""Gespeicherte Orte nachschlagen (für Bereiche, die einen Ort nennen).

Ein Termin trägt eine Kopie von Name und Anschrift. Stimmt der Name mit einem gespeicherten Ort
überein („Gebäude“ oder „Gebäude, Raum“), zeigt der Termin zusätzlich auf diesen Ort; so
verweisen Terminort, Anlage (Räume und Anlagen) und Heimspielstätte auf denselben Ort.
"""

from __future__ import annotations

from organizations.models import Organization

from .models import Place


def visible(org_id: int):
    """Orte, die eine Einheit auswählen kann: eigene und die ihres Dachverbands."""
    parent = (
        Organization.objects.filter(pk=org_id, parent__type="federation")
        .values_list("parent_id", flat=True)
        .first()
    )
    ids = [org_id] + ([parent] if parent else [])
    return Place.objects.filter(organization_id__in=ids)


def find(org_id: int | None, name: str) -> Place | None:
    """Aktiver Ort mit diesem Namen (ohne Rücksicht auf Groß- und Kleinschreibung)."""
    name = (name or "").strip()
    if not org_id or not name:
        return None
    building, _sep, room = name.partition(", ")
    qs = visible(org_id).filter(is_active=True)
    hits = []
    if room:
        hits = list(
            qs.filter(
                parent__name__iexact=building.strip(),
                parent__is_active=True,
                name__iexact=room.strip(),
            )
        )
    if not hits:
        hits = list(qs.filter(parent__isnull=True, name__iexact=name))
    # Eigener Ort vor dem gleichnamigen des Dachverbands
    hits.sort(key=lambda p: (p.organization_id != org_id, p.pk))
    return hits[0] if hits else None
