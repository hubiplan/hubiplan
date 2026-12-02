"""Beitrag der Wettbewerbe zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump, row, rows

from .models import AwardGrant, ShootOffEntry, Starter


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    mine = anfrage.mine
    files["wettbewerbe.json"] = dump(
        {
            "starts": [
                {"wettbewerb": str(s.competition), **row(s, {"organization", "membership"})}
                for s in Starter.objects.filter(**mine).select_related("competition")
            ],
            "stechen": rows(ShootOffEntry.objects.filter(**mine)),
            "auszeichnungen": rows(AwardGrant.objects.filter(**mine)),
        }
    )
    return files


def register() -> None:
    auskunft.register_part("competitions", teil)
