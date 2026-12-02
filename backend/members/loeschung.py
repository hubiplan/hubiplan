"""Was die Fachmodule beim Löschen einer Mitgliedschaft selbst erledigen.

Beim Löschen nach Austritt oder Löschfrist (``workflows.purge_membership``) und beim Entfernen
des Namens aus der Vereinsgeschichte (``workflows.erase_history``) kennt dieser Bereich nur die
eigenen Daten. Jedes Fachmodul meldet in seiner ``apps.py`` an, was es zur Person löscht oder
leert. ``tests/test_schicht_anmeldungen.py`` hält fest, dass kein Schritt fehlt: Fehlte einer,
blieben Daten still stehen.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass, field

from .models import Membership


@dataclass(frozen=True)
class Loeschung:
    """Die zu löschende Mitgliedschaft, ihr Verein samt Einheiten darunter und die Haushalte,
    zu denen sie gehörte (die Zugehörigkeit ist beim Aufruf schon gelöscht)."""

    membership: Membership
    org_ids: list[int]
    homes: list[int] = field(default_factory=list)

    @property
    def person(self):
        return self.membership.person

    @property
    def club(self):
        return self.membership.organization


# Daten der Mitgliedschaft löschen, bevor sie als gelöscht gespeichert wird
_purge_steps: dict[str, Callable[[Loeschung], None]] = {}
# Spuren leeren (Namen, Freitexte, Zugänge), nachdem sie als gelöscht gespeichert ist
_trace_steps: dict[str, Callable[[Loeschung], None]] = {}
# Namen aus der Vereinsgeschichte entfernen; ``step(membership, org_ids)`` liefert Zahlen je
# Art für die Rückmeldung an den Vorstand
_history_steps: dict[str, Callable[[Membership, list[int]], dict[str, int]]] = {}
# Nach dem Einspielen eines älteren Backups (``loeschliste``): Trägt die Vereinsgeschichte den
# Namen wieder? ``check(rows)`` bekommt Zeilen mit ``pk`` (Mitgliedschaft) und ``person_id`` und
# liefert die Mitgliedschaften, bei denen das so ist
_history_left: dict[str, Callable[[list[dict]], set[int]]] = {}


def register_purge_step(name: str, step: Callable[[Loeschung], None]) -> None:
    _purge_steps[name] = step


def register_trace_step(name: str, step: Callable[[Loeschung], None]) -> None:
    _trace_steps[name] = step


def register_history_step(
    name: str, step: Callable[[Membership, list[int]], dict[str, int]]
) -> None:
    _history_steps[name] = step


def register_history_left(name: str, check: Callable[[list[dict]], set[int]]) -> None:
    _history_left[name] = check


def purge(loeschung: Loeschung) -> None:
    for step in _purge_steps.values():
        step(loeschung)


def traces(loeschung: Loeschung) -> None:
    for step in _trace_steps.values():
        step(loeschung)


def history(membership: Membership, org_ids: list[int]) -> dict[str, int]:
    counts: dict[str, int] = {}
    for step in _history_steps.values():
        counts.update(step(membership, org_ids))
    return counts


def history_left(rows: list[dict]) -> set[int]:
    hit: set[int] = set()
    for check in _history_left.values():
        hit |= check(rows)
    return hit
