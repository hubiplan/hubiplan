"""Beitrag von „Rückgängig“ zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from members import loeschung

from .purge import forget_person


def traces(fall: loeschung.Loeschung) -> None:
    """Ältere Änderungspakete mit Daten der Person löschen, auch in den Untereinheiten
    (Gesamtaudit 15.11., PF-17)."""
    for org_id in fall.org_ids:
        forget_person(org_id, fall.membership.person_id)


def register() -> None:
    loeschung.register_trace_step("changes", traces)
