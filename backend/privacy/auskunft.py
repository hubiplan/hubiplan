"""Beitrag der Datenschutz-Werkzeuge zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from access.models import Employment
from members import auskunft
from members.auskunft import rows

from .models import ConfidentialityPledge


def konto(user, org_ids: list[int]) -> list[dict]:
    """Bestätigte Verpflichtungen auf Vertraulichkeit des Kontos in diesen Einheiten."""
    return rows(
        ConfidentialityPledge.objects.filter(user=user, organization_id__in=org_ids), {"user"}
    )


def beschaeftigung(user, org_ids: list[int]) -> list[dict]:
    """Beschäftigungen des Kontos (Mitarbeitende) in diesen Einheiten."""
    return rows(
        Employment.objects.filter(user=user, organization_id__in=org_ids),
        {"user", "person", "reduced_at"},
    )


def register() -> None:
    auskunft.register_account_part("vertraulichkeit", konto)
    auskunft.register_account_part("beschaeftigung", beschaeftigung)
