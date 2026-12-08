"""Ermäßigungen im Beitragslauf und Antworten auf Rechnungsmails.

Beitragsnachweise (``feeproofs``) bauen auf Rechnungen auf: Sie ermäßigen Beiträge nur mit
Nachweis und nehmen Antworten mit Nachweis an der persönlichen Adresse an. Beides meldet
``feeproofs/apps.py`` hier an; so importieren Rechnungen die Nachweise nicht.
"""

from __future__ import annotations

from collections.abc import Callable
from typing import Any

from incoming import mail as incoming_mail


class OhneErmaessigung:
    """Ohne angemeldete Nachweise: keine Ermäßigung, nichts zu zählen."""

    regular = provisional = unreviewed = 0

    def __init__(self, *args, **kwargs):
        pass

    def adjust(self, *args, **kwargs):
        return None


# ``context(org, membership_ids, year, on)`` lädt Ermäßigungen und Nachweise für einen Lauf
_context: Callable[..., Any] = OhneErmaessigung


def register_context(context: Callable[..., Any]) -> None:
    global _context
    _context = context


def register_mail_handler(name: str, handler: Callable[[Any, list[str]], Any]) -> None:
    """Antworten an persönliche Adressen nimmt das Rechnungspostfach an (incoming/mail.py)."""
    incoming_mail.register_handler(name, handler)


def context(org, membership_ids, year: int, on):
    return _context(org, membership_ids, year, on)
