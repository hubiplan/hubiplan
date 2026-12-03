"""Beitrag der Webseite zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from members import loeschung

from .models import PublicationConsent
from .services import set_entry


def history(membership, org_ids: list[int]) -> dict[str, int]:
    """Widerspruch gegen die Namensnennung in allen öffentlichen Ausgaben (Fachfrage FF-25,
    Gesamtaudit 15.11., PF-05): Alle Widersprüche der Webseite gelten für diese
    Mitgliedschaft, alle Einwilligungen enden. Zahl der neu eingetragenen Widersprüche (0,
    wenn schon alles gilt)."""
    Source = PublicationConsent.Source
    new = 0
    for category, _ in PublicationConsent.Category.choices:
        objection = category in PublicationConsent.OBJECTION_CATEGORIES
        before, _after = set_entry(membership, category, objection, Source.BOARD, None)
        if objection and not before:
            new += 1
    return {"Widersprüche": new}


def register() -> None:
    loeschung.register_history_step("website", history)
