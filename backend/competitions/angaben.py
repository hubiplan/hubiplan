"""Angaben zu einem Wettbewerb aus Bereichen, die auf den Wettbewerben aufbauen.

Ein Wettbewerb kann aus einer Ausschreibung an Untereinheiten entstehen (Meldungen). Die
Meldungen melden in ihrer ``apps.py`` an, was die Ansicht eines Wettbewerbs dazu zeigt; die
Wettbewerbe importieren sie nicht.
"""

from __future__ import annotations

from collections.abc import Callable

_details: dict[str, Callable] = {}


def register_detail(key: str, fn: Callable) -> None:
    """``fn(competition)`` liefert den Wert ``key`` in der Ansicht des Wettbewerbs."""
    _details[key] = fn


def details(competition) -> dict:
    return {key: fn(competition) for key, fn in _details.items()}
