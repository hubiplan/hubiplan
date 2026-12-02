"""Beitrag der Belegungen zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import STAFF, Anfrage, dump, row

from .models import Booking as Belegung


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    membership = anfrage.membership
    # Belegungen für das Mitglied, ohne Bearbeiter und ohne Kontaktangaben Dritter
    files["belegungen.json"] = dump(
        [
            {
                "objekt": b.item.title,
                **row(
                    b,
                    STAFF
                    | {"organization", "member", "version", "contact"}
                    | {"booked_by", "handed_out_by", "returned_by"},
                ),
            }
            for b in Belegung.objects.filter(member=membership).select_related("item")
        ]
    )
    return files


def register() -> None:
    auskunft.register_part("bookings", teil)
