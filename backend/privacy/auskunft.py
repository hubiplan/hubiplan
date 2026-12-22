"""Beitrag der Datenschutz-Werkzeuge zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

import datetime

from access import leads
from access.models import Employment
from members import auskunft
from members.auskunft import rows

from .models import ConfidentialityPledge


def konto(user, org_ids: list[int]) -> list[dict]:
    """Bestätigte Verpflichtungen auf Vertraulichkeit des Kontos in diesen Einheiten."""
    return rows(
        ConfidentialityPledge.objects.filter(user=user, organization_id__in=org_ids), {"user"}
    )


def beschaeftigung(user, org_ids: list[int]) -> list[dict]:
    """Beschäftigungen des Kontos (Mitarbeitende) in diesen Einheiten."""
    found = Employment.objects.filter(user=user, organization_id__in=org_ids).order_by("pk")
    data = rows(found, {"user", "person", "reduced_at"})
    # Gruppen, Mannschaften, Kurse und Schichten seit Beginn der Beschäftigung
    for row, employment in zip(data, found, strict=True):
        led = leads.led_after(employment, employment.valid_from - datetime.timedelta(days=1))
        if led:
            row["leitungen"] = led
    return data


def register() -> None:
    auskunft.register_account_part("vertraulichkeit", konto)
    auskunft.register_account_part("beschaeftigung", beschaeftigung)
