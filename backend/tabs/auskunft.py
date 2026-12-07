"""Beitrag des Verzehrkontos zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump

from .models import TabEntry


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    # Verzehrkonto: alle Striche mit Stand und Rechnung
    return {
        "verzehrkonto.json": dump(
            [
                {
                    "tag": e.day,
                    "artikel": e.name,
                    "menge": e.quantity,
                    "preis": e.price,
                    "termin": e.event.title if e.event_id else "",
                    "rechnung": e.invoice.display_number if e.invoice_id else "",
                    "zurueckgenommen": e.cancelled_at,
                    "eingetragen": e.created_at,
                }
                for e in TabEntry.objects.filter(membership=anfrage.membership).select_related(
                    "event", "invoice"
                )
            ]
        )
    }


def register() -> None:
    auskunft.register_part("tabs", teil)
