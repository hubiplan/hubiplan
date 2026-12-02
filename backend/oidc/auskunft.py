"""Beitrag der Nextcloud-Anbindung zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft

from .models import Account


def konto(user, org_ids: list[int]) -> list[dict]:
    """Nextcloud-Konten des Kontos in diesen Einheiten."""
    return [
        {
            "dienst": a.client.name,
            "benutzername": a.nc_user,
            "erste_anmeldung": a.first_login_at,
            "letzte_anmeldung": a.last_login_at,
            "von_hubiplan_deaktiviert": a.disabled_by_hubiplan,
        }
        for a in Account.objects.filter(user=user, organization_id__in=org_ids).select_related(
            "client"
        )
    ]


def register() -> None:
    auskunft.register_account_part("nextcloud", konto)
