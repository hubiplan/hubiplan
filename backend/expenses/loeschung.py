"""Beitrag der Auslagen zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from django.utils import timezone

from core.encfields import update_encrypted
from members import loeschung

from .models import ExpenseClaim, ExpenseLink


def traces(entry: loeschung.Loeschung) -> None:
    """Persönliche Links sperren; Entwürfe verlieren Name, E-Mail und Bankdaten. Eingereichte
    und ausgezahlte Anträge bleiben (Aufbewahrung nach § 147 AO; Sicherheitsprüfung
    29.11.2026, M-14)."""
    membership = entry.membership
    ExpenseLink.objects.filter(membership=membership, revoked_at__isnull=True).update(
        revoked_at=timezone.now()
    )
    update_encrypted(
        ExpenseClaim.objects.filter(membership=membership, status=ExpenseClaim.Status.DRAFT),
        name="",
        email="",
        payee={},
    )


def register() -> None:
    loeschung.register_trace_step("expenses", traces)
