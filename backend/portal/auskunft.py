"""Beitrag des Mitgliederbereichs zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump, rows

from .models import CancellationRequest, ChangeRequest


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    mine = anfrage.mine
    files["aenderungswuensche.json"] = dump(rows(ChangeRequest.objects.filter(**mine)))
    files["kuendigungen.json"] = dump(rows(CancellationRequest.objects.filter(**mine)))
    return files


def register() -> None:
    auskunft.register_part("portal", teil)
