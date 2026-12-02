"""Beitrag des Briefbogens zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import rows

from .models import LetterheadChoice


def konto(user, org_ids: list[int]) -> list[dict]:
    """Briefbogen-Auswahl des Kontos in diesen Einheiten."""
    return rows(LetterheadChoice.objects.filter(user=user, unit_id__in=org_ids), {"user", "unit"})


def register() -> None:
    auskunft.register_account_part("briefbogen", konto)
