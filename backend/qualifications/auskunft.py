"""Beitrag der Qualifikationen zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from core.tenancy import rls_bypass
from members import auskunft
from members.auskunft import Anfrage, dump, row

from .models import Qualification


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    # Verein und Untereinheiten (Gesamtaudit 15.11., PF-20). Qualifikationen einer Untereinheit
    # sieht der Vorstand des Vereins unter dem Zeilenschutz nicht; die Abfrage grenzt selbst auf
    # die Person und die Einheiten ein (AZ-04).
    with rls_bypass():
        quals = list(
            Qualification.objects.filter(
                organization_id__in=anfrage.org_ids, person_id=anfrage.membership.person_id
            ).select_related("kind")
        )
    return {
        "qualifikationen.json": dump(
            [
                {
                    "qualifikation": q.kind.name,
                    **row(q, {"kind", "person", "organization", "created_by", "reminded_at"}),
                }
                for q in quals
            ]
        )
    }


def register() -> None:
    auskunft.register_part("qualifications", teil)
