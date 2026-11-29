"""Zugänge eines Kontos, die nicht an einer Rolle hängen.

Die Rechteverwaltung muss wissen, in welchen Einheiten ein Konto außer über Rollen noch
Zugang hat (Mitgliederbereich, Anmeldung für andere Dienste, KI-Assistenten). Die Bereiche,
denen solche Zugänge gehören, melden hier in ihrer ``apps.py`` eine Quelle an; die
Rechteverwaltung importiert sie nicht.
"""

from __future__ import annotations

from collections.abc import Callable, Iterable

_sources: dict[str, Callable[[object], Iterable[int]]] = {}


def register(name: str, source: Callable[[object], Iterable[int]]) -> None:
    """``source(user)`` liefert die IDs der Einheiten, in denen das Konto Zugang hat."""
    _sources[name] = source


def registered() -> tuple[str, ...]:
    return tuple(sorted(_sources))


def org_ids(user) -> set[int]:
    """Einheiten aller angemeldeten Zugänge. Der Aufrufer liest ohne Zeilenschutz."""
    found: set[int] = set()
    for source in _sources.values():
        found |= set(source(user))
    return found


_office_clubs: Callable | None = None


def register_office_clubs(source: Callable) -> None:
    """``source(user, rights_only)`` liefert die Vereine, in denen das Konto über ein Amt in
    einer Untereinheit arbeitet (``rights_only``: nur Ämter mit Rechten)."""
    global _office_clubs
    _office_clubs = source


def office_clubs(user, *, rights_only: bool = False) -> list:
    """Vereine über Ämter in Untereinheiten. Ohne Anmeldung ein Programmfehler."""
    return _office_clubs(user, rights_only)
