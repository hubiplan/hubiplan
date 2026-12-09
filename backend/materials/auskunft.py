"""Beitrag des Materials zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump, rows

from .models import MaterialItem, MaterialLoan


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    membership = anfrage.membership
    files["material.json"] = dump(
        rows(MaterialItem.objects.filter(member=membership), {"member", "version"})
    )
    # Ausgaben mit Rückgabefrist (vorher Musikausstattung); ohne Bearbeiter und alten Ort
    files["ausgaben.json"] = dump(
        rows(
            MaterialLoan.objects.filter(member=membership),
            {"member", "issued_by", "returned_by", "location_before"},
        )
    )
    return files


def register() -> None:
    auskunft.register_part("materials", teil)
