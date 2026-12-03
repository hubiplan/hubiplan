"""Bereiche, die auf dem Material aufbauen, melden sich hier an (``apps.py``).

- Ausleihen (Musik): Ausgeliehenes Material lässt sich nicht löschen und wird beim
  Aufräumen nicht endgültig entfernt (``register_lent``).
- Belegung (Buchungen): prüft die Belegungsregeln einer Anlage und rechnet künftige
  Belegungen neu aus, wenn sich Regeln oder Bereiche ändern (``register_belegung``).
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass

from rest_framework.exceptions import ValidationError

# Name -> (fn(items) -> ausgeliehene unter items, Meldung)
_lent: dict[str, tuple[Callable, str]] = {}


def register_lent(name: str, fn: Callable, message: str) -> None:
    """``fn(items)`` gibt die Teile von ``items`` zurück, die gerade ausgeliehen sind."""
    _lent[name] = (fn, message)


def ensure_not_lent(item) -> None:
    items = type(item).objects.filter(pk=item.pk)
    for fn, message in _lent.values():
        if fn(items).exists():
            raise ValidationError(message)


def without_lent(items):
    for fn, _message in _lent.values():
        items = items.exclude(pk__in=fn(items).values("pk"))
    return items


@dataclass(frozen=True)
class Belegung:
    # dict -> geprüfte Regeln (wirft ValidationError)
    validate_rules: Callable
    # item -> None
    rebuild: Callable


_belegung: Belegung | None = None


def register_belegung(belegung: Belegung) -> None:
    global _belegung
    _belegung = belegung


def belegung() -> Belegung:
    if _belegung is None:
        raise RuntimeError("Keine Belegung angemeldet (bookings/apps.py)")
    return _belegung
