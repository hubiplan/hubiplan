"""Beitrag des Materials zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump, rows

from .models import MaterialItem


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    membership = anfrage.membership
    files["material.json"] = dump(
        rows(MaterialItem.objects.filter(member=membership), {"member", "version"})
    )
    return files


def register() -> None:
    auskunft.register_part("materials", teil)
