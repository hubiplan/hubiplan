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
