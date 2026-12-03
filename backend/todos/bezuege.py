"""Bezüge einer Aufgabe zu Bereichen, die auf den Aufgaben aufbauen.

Eine Aufgabe kann beim Anlegen an Material hängen, und die Ansicht einer Aufgabe zeigt einen
Link zur Notenausgabe, aus der sie entstand. Diese Bereiche melden sich in ihrer ``apps.py``
hier an; die Aufgaben importieren sie nicht.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass


@dataclass(frozen=True)
class Bezug:
    # (user, data, org_id, dept_id) -> Stand: prüft und sperrt das Ziel vor dem Anlegen
    prepare: Callable
    # (todo, user, Stand): verknüpft die eben angelegte Aufgabe
    attach: Callable


_links: dict[str, Bezug] = {}
_fields: dict[str, Callable] = {}


def register_link(field: str, prepare: Callable, attach: Callable) -> None:
    """Beim Anlegen mit ``field`` in den Eingaben hängt die Aufgabe an diesem Bereich."""
    _links[field] = Bezug(prepare, attach)


def register_field(key: str, fn: Callable) -> None:
    """``fn(todo, scope)`` liefert den Wert ``key`` in der Ansicht der Aufgabe."""
    _fields[key] = fn


def prepare(user, data: dict, org_id, dept_id) -> list[tuple[Bezug, object]]:
    return [
        (link, link.prepare(user, data, org_id, dept_id))
        for field, link in _links.items()
        if data.get(field) is not None
    ]


def attach(todo, user, prepared: list[tuple[Bezug, object]]) -> None:
    for link, state in prepared:
        link.attach(todo, user, state)


def fields(todo, scope) -> dict:
    return {key: fn(todo, scope) for key, fn in _fields.items()}
