"""Beitrag der Rechnungen zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from core.encfields import update_encrypted
from members import loeschung
from members.models import HouseholdMember

from .models import HouseholdPayer


def _purge_household_payers(homes: list[int]) -> None:
    """Zahler eines Haushalts leeren, wenn niemand darin mehr ungelöscht Mitglied ist
    (Gesamtaudit 15.11., PF-16): Name, Anschrift und Mail eines externen Zahlers blieben
    sonst unbefristet. Rechnungen haben eigene Kopien und bleiben; das Mandat am Haushalt
    folgt den Büchern (finance/retention.py)."""
    for household_id in set(homes):
        others = HouseholdMember.objects.filter(
            household_id=household_id, membership__purged_at__isnull=True
        ).exists()
        if others:
            continue
        update_encrypted(
            HouseholdPayer.objects.filter(household_id=household_id),
            name="",
            attention="",
            street="",
            postal_code="",
            city="",
            email="",
        )
        HouseholdPayer.objects.filter(household_id=household_id).update(
            country="", order_reference="", leitweg_id="", membership=None, partner=None
        )


def purge(entry: loeschung.Loeschung) -> None:
    _purge_household_payers(entry.homes)


def register() -> None:
    loeschung.register_purge_step("billing", purge)
