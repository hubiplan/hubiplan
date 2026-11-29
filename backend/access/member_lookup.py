"""Mitgliedsakten für die Rollenzuweisung.

Ein Amt hängt an einer Person (``RoleAssignment.person``). Beim Besetzen wählt man ein
Mitglied der Einheit aus; die Mitglieder melden dafür in ihrer ``apps.py`` zwei Abfragen an,
die Rechteverwaltung importiert sie nicht.
"""

from __future__ import annotations

from collections.abc import Callable

_person: Callable | None = None
_record: Callable | None = None


def register(*, person: Callable, record: Callable) -> None:
    """``person(org, membership_id)`` liefert die Person der Mitgliedsakte oder ``None``,
    ``record(org, person_id)`` die Nummer ihrer neuesten Akte in der Einheit oder ``None``."""
    global _person, _record
    _person, _record = person, record


def person_of(org, membership_id):
    return _person(org, membership_id)


def record_id(org, person_id) -> int | None:
    return _record(org, person_id)
