"""Beitrag der Kasse zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump, row, rows

from .models import Booking, CashReceipt, Donation, DonationStatement


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    mine = anfrage.mine
    return {
        "zuwendungen.json": dump([row(d, {"created_by"}) for d in Donation.objects.filter(**mine)]),
        "kasse.json": dump(
            {
                "buchungen": rows(Booking.objects.filter(**mine), {"version"}),
                "quittungen": rows(CashReceipt.objects.filter(**mine)),
                "zuwendungsbestaetigungen": rows(DonationStatement.objects.filter(**mine)),
            }
        ),
    }


def register() -> None:
    auskunft.register_part("finance", teil)
