"""Was die Einheiten dem Kern anmelden (``core/orgtree.py``)."""

from __future__ import annotations

from . import kette
from .models import Organization


def node(org_id: int) -> tuple[str, int | None] | None:
    row = Organization.objects.filter(pk=org_id).values("type", "parent_id").first()
    return (row["type"], row["parent_id"]) if row else None


def scope(org_id: int) -> int | None:
    """Verbandsbereich einer Organisation (Organisationen haben kein RLS); je Anfrage einmal."""
    return kette.gemerkt(("scope", org_id), lambda: _scope(org_id))


def _scope(org_id: int) -> int | None:
    org = Organization.objects.filter(pk=org_id).select_related("parent").first()
    if org is None:
        return None
    if org.type == Organization.Type.CLUB and org.parent and org.parent.type == "federation":
        return org.parent_id
    return org.pk


def platform_id() -> int:
    return Organization.platform().pk
