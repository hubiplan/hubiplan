"""Anschluss des Verbunds (``peering``) an Rundschreiben.

Rundschreiben eines Dachverbands gehen auch an Vereine auf anderen Instanzen; weitergegebene
Rundschreiben melden nach dem Versand ihre Zahlen zurück. Der Verbund meldet diese Aufrufe in
``peering/apps.py`` an; so importieren Rundschreiben den Verbund nicht.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True)
class Verbund:
    # Kopplungen zu fernen Vereinen, an die ein Rundschreiben weitergegeben wird
    remote_targets: Callable[[Any], list]
    # An diese Vereine weitergeben; sie verschicken selbst (ohne Mailadressen)
    forward: Callable[[Any], None]
    # Nach dem Versand eines weitergegebenen Rundschreibens die Zahlen melden
    after_sending: Callable[[Any], None]


_verbund: Verbund | None = None


def register(verbund: Verbund) -> None:
    global _verbund
    _verbund = verbund


def verbund() -> Verbund:
    if _verbund is None:
        raise RuntimeError("Der Verbund (peering) hat sich nicht angemeldet.")
    return _verbund
