"""Beitrag der Rundschreiben zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import STAFF, Anfrage, dump, row

from .models import CircularRecipient


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    mine = anfrage.mine
    files["rundschreiben.json"] = dump(
        [
            {"rundschreiben": str(r.circular), **row(r, STAFF | {"organization", "membership"})}
            for r in CircularRecipient.objects.filter(**mine).select_related("circular")
        ]
    )
    return files


def register() -> None:
    auskunft.register_part("circulars", teil)
