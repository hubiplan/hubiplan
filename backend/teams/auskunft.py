"""Beitrag der Mannschaften zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump

from .models import TeamMember


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    # Mannschaften: Kaderplätze mit Rolle, Rückennummer und Position
    return {
        "mannschaften.json": dump(
            [
                {
                    "mannschaft": m.team.name,
                    "saison": f"{m.team.season_start} – {m.team.season_end}",
                    "rolle": m.get_role_display(),
                    "rueckennummer": m.number,
                    "position": m.position,
                    "seit": m.created_at,
                }
                for m in TeamMember.objects.filter(membership=anfrage.membership).select_related(
                    "team"
                )
            ]
        )
    }


def register() -> None:
    auskunft.register_part("teams", teil)
