"""Ermäßigungen im Beitragslauf und Antworten auf Rechnungsmails.

Beitragsnachweise (``feeproofs``) bauen auf Rechnungen auf: Sie ermäßigen Beiträge nur mit
Nachweis und nehmen Antworten mit Nachweis an der persönlichen Adresse an. Beides meldet
``feeproofs/apps.py`` hier an; so importieren Rechnungen die Nachweise nicht.
"""

from __future__ import annotations

from collections.abc import Callable
from typing import Any


class OhneErmaessigung:
    """Ohne angemeldete Nachweise: keine Ermäßigung, nichts zu zählen."""

    regular = provisional = unreviewed = 0

    def __init__(self, *args, **kwargs):
        pass

    def adjust(self, *args, **kwargs):
        return None


# ``context(org, membership_ids, year, on)`` lädt Ermäßigungen und Nachweise für einen Lauf
_context: Callable[..., Any] = OhneErmaessigung
# Eingehende Mail an eine persönliche Adresse: ``handler(msg, addresses)`` gibt ``None`` zurück,
# wenn die Mail nicht dazugehört, sonst das Ergebnis der Verarbeitung
_mail_handlers: dict[str, Callable[[Any, list[str]], Any]] = {}


def register_context(context: Callable[..., Any]) -> None:
    global _context
    _context = context


def register_mail_handler(name: str, handler: Callable[[Any, list[str]], Any]) -> None:
    _mail_handlers[name] = handler


def context(org, membership_ids, year: int, on):
    return _context(org, membership_ids, year, on)


def handle_mail(msg, addresses: list[str]):
    for handler in _mail_handlers.values():
        handled = handler(msg, addresses)
        if handled is not None:
            return handled
    return None
