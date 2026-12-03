"""Beitrag der Beitragsnachweise zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from members import loeschung

from .models import DiscountAssignment, FeeProof, ProofLink, ProofNotice


def purge(entry: loeschung.Loeschung) -> None:
    """Ermäßigung mit Nachweis: Zuordnungen, Nachweise (samt Dateien), Hinweise, Links."""
    for model in (FeeProof, DiscountAssignment, ProofLink, ProofNotice):
        model.objects.filter(membership=entry.membership).delete()


def register() -> None:
    loeschung.register_purge_step("feeproofs", purge)
