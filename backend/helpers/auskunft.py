"""Beitrag der Helferdienste zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump, row

from .models import ShiftAssignment


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    membership = anfrage.membership
    files["helferdienste.json"] = dump(
        [
            {
                "dienstplan": a.shift.duty.plan.title,
                "dienst": a.shift.duty.name,
                "beginn": a.shift.starts_at,
                "ende": a.shift.ends_at,
                **row(a, {"shift", "membership", "organization", "created_by", "phone"}),
            }
            for a in ShiftAssignment.objects.filter(membership=membership).select_related(
                "shift__duty__plan"
            )
        ]
    )

    return files


def register() -> None:
    auskunft.register_part("helpers", teil)
