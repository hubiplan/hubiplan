"""Kontext der Änderungsverfolgung je Anfrage (Rückgängig, Bereich ``changes``).

Hier liegt nur, was auch die unteren Schichten brauchen: welche Sammlung von Änderungen gerade
läuft und ob gerade nichts mitgeschrieben wird. Das Mitschreiben selbst steht in
``changes/tracking.py``.
"""

from __future__ import annotations

import uuid
from collections.abc import Iterator
from contextlib import contextmanager
from contextvars import ContextVar
from dataclasses import dataclass, field
from typing import Any


@dataclass
class Context:
    set_id: uuid.UUID
    user_id: int | None
    org_id: int | None = None
    seq: int = 0
    blocked: str = ""
    suppressed: int = 0
    internal: int = 0
    reverts: uuid.UUID | None = None
    has_create: bool = False
    has_delete: bool = False
    written: bool = False
    # SET_NULL-Aktualisierungen beim Löschen, die erwartet und schon erfasst sind
    expected_nulls: set[tuple[str, str]] = field(default_factory=set)
    persons: dict[tuple[str, Any], int | None] = field(default_factory=dict)

    def block(self, reason: str) -> None:
        if not self.blocked:
            self.blocked = reason


_current: ContextVar[Context | None] = ContextVar("hubiplan_changes", default=None)


def active() -> Context | None:
    ctx = _current.get()
    if ctx is None or ctx.suppressed:
        return None
    return ctx


def current_set_id() -> uuid.UUID | None:
    ctx = active()
    return ctx.set_id if ctx else None


@contextmanager
def tracking(user_id: int | None) -> Iterator[Context]:
    ctx = Context(set_id=uuid.uuid4(), user_id=user_id)
    token = _current.set(ctx)
    try:
        yield ctx
    finally:
        _current.reset(token)


@contextmanager
def suppress() -> Iterator[None]:
    """Nichts mitschreiben (z. B. beim Löschen nach Ablauf der Löschfrist)."""
    ctx = _current.get()
    if ctx is None:
        yield
        return
    ctx.suppressed += 1
    try:
        yield
    finally:
        ctx.suppressed -= 1


@contextmanager
def internal() -> Iterator[None]:
    """Eigene Sammel-Aktualisierungen beim Zurückspielen nicht als Hindernis werten."""
    ctx = _current.get()
    if ctx is None:
        yield
        return
    ctx.internal += 1
    try:
        yield
    finally:
        ctx.internal -= 1
