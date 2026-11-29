"""Zugänge von Mitgliedern, wie die Konten sie kennen müssen.

Ob ein Konto noch gebraucht wird und zu welchen Einheiten es gehört, hängt auch am
Mitgliederbereich. Der Bereich ``portal`` meldet sich hier in seiner ``apps.py`` an; die
Konten importieren ihn nicht.
"""

from __future__ import annotations

from collections.abc import Callable, Iterable

_user_ids: list[Callable[[], object]] = []
_org_ids: list[Callable[[object], Iterable[int]]] = []


def register(*, user_ids: Callable[[], object], org_ids: Callable[[object], Iterable[int]]) -> None:
    """``user_ids()``: Abfrage der Konten mit Zugang (für ``pk__in``).
    ``org_ids(user)``: Einheiten, in denen das Konto Zugang hat."""
    if user_ids not in _user_ids:
        _user_ids.append(user_ids)
    if org_ids not in _org_ids:
        _org_ids.append(org_ids)


def registered() -> bool:
    return bool(_user_ids and _org_ids)


def user_id_queries() -> list:
    return [source() for source in _user_ids]


def org_ids(user) -> set[int]:
    """Der Aufrufer liest ohne Zeilenschutz."""
    found: set[int] = set()
    for source in _org_ids:
        found |= set(source(user))
    return found
