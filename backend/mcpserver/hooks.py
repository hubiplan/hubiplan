"""Was die KI-Schnittstelle bei tieferen Bereichen anmeldet (siehe ``apps.py``)."""

from __future__ import annotations

from access.modules import module_on
from core.tenancy import rls_bypass

from .models import McpGrant
from .oauth import MODULE


def access_org_ids(user):
    """Einheiten, in denen das Konto einen verbundenen KI-Assistenten hat."""
    return McpGrant.objects.filter(user=user, revoked_at__isnull=True).values_list(
        "organization_id", flat=True
    )


def account_part(user, org_ids: list[int]) -> list[dict]:
    """Auskunft: verbundene KI-Assistenten des Kontos in diesen Einheiten."""
    return [
        {
            "assistent": g.client.name,
            "rechte": g.scopes,
            "verbunden": g.created_at,
            "zuletzt_benutzt": g.last_used_at,
            "gültig_bis": g.expires_at,
            "getrennt": g.revoked_at,
        }
        for g in McpGrant.objects.filter(user=user, organization_id__in=org_ids).select_related(
            "client"
        )
    ]


def upload_link_ok(link) -> bool:
    """Hochladelink eines Assistenten: Verbindung noch aktiv und Modul an."""
    with rls_bypass():
        grant = McpGrant.objects.filter(pk=link.grant_id).first()
    return grant is not None and grant.is_active and module_on(link.organization, MODULE)
