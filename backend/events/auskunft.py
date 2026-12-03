"""Beitrag der Termine zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump, row

from .models import EventResponse


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    membership = anfrage.membership
    files["termine.json"] = dump(
        [
            {"termin": r.event.title, **row(r, {"event", "membership", "organization"})}
            for r in EventResponse.objects.filter(membership=membership).select_related("event")
        ]
    )

    return files


def register() -> None:
    auskunft.register_part("events", teil)
