"""Abläufe der Fachmodule, die die Einheiten anstoßen.

Gegenstück zu ``facts.py``: Dort fragen die Einheiten etwas ab, hier lösen sie etwas aus
(beim Löschen einer Einheit, beim Einrichten des ersten Verwalters). Die Fachmodule melden
den Ablauf in ihrer ``apps.py`` unter einem Namen an; die Einheiten importieren ihn nicht.
``NAMES`` nennt alle erwarteten Abläufe, ein Test hält sie fest.
"""

from __future__ import annotations

from collections.abc import Callable

# Name -> wozu
NAMES = {
    "finance.release_unit": "Schreibschutz der Bücher für das Löschen einer ganzen Einheit lösen",
    "members.create_decoy": "Köder als erfundenes Mitglied der Plattform anlegen",
    "members.delete_decoy": "Köder löschen",
    "members.erase_orphans": "Personen ohne Mitgliedschaft nach dem Löschen einer Einheit löschen",
    "members.note_erased_unit": "gelöschte Einheit auf die Löschliste setzen",
    "members.remove_role_holders": "Inhaber einer Rolle aus den Mitgliedsakten entfernen",
    "portal.setup_unit_manager": "ersten Verwalter einer Untereinheit einrichten",
}

_steps: dict[str, Callable] = {}


def register(name: str, step: Callable) -> None:
    if name not in NAMES:
        raise ValueError(f"Unbekannter Ablauf: {name}")
    _steps[name] = step


def registered() -> set[str]:
    return set(_steps)


def run(name: str, *args):
    """Ablauf ausführen. Eine fehlende Anmeldung ist ein Programmfehler, kein Überspringen."""
    return _steps[name](*args)
