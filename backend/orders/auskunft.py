"""Beitrag der Sammelbestellungen zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump

from .models import MemberOrder


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    membership = anfrage.membership
    # Sammelbestellungen: eigene Bestellungen mit Positionen
    files["bestellungen.json"] = dump(
        [
            {
                "sammelbestellung": o.campaign.title,
                "frist": o.campaign.deadline,
                "bemerkung": o.note,
                "positionen": [
                    {"artikel": line.article.name, "auswahl": line.variant, "menge": line.quantity}
                    for line in o.lines.select_related("article")
                ],
                "rechnung": o.invoice.display_number if o.invoice_id else "",
                "ausgegeben": o.handed_out_at,
                "angelegt": o.created_at,
            }
            for o in MemberOrder.objects.filter(membership=membership).select_related(
                "campaign", "invoice"
            )
        ]
    )

    return files


def register() -> None:
    auskunft.register_part("orders", teil)
