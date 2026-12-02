"""Anschluss des Verbunds (``peering``) an die Mitgliederverwaltung.

Liegt ein Verein oder der Dachverband auf einer anderen Instanz, fragt die Mitgliederverwaltung
dort nach (anderswo aktiv?, Verbandsnummer) und meldet Wechselanfragen dorthin. Der Verbund baut
auf der Mitgliederverwaltung auf und meldet diese Aufrufe in ``peering/apps.py`` an; so
importiert ``members`` den Verbund nicht (Konzept: Fachmodule entflechten, Stufe 3).
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True)
class Verbund:
    # Verbandsnummer, die ein ferner Dachverband vergeben hat (``None`` ohne Meldung)
    number_for: Callable[[Any], Any | None]
    # Name der anderen Einheit, wenn die Person beim fernen Dachverband anderswo aktiv ist
    ask_active_elsewhere: Callable[..., str | None]
    # Wechselanfrage an einen bisherigen Verein auf einer anderen Instanz
    transfer_asked: Callable[[Any], Any]
    transfer_cancelled: Callable[[Any], None]
    # Entscheidung des alten Vereins an einen neuen Verein auf einer anderen Instanz
    transfer_decided: Callable[[Any], None]


_verbund: Verbund | None = None


def register(verbund: Verbund) -> None:
    global _verbund
    _verbund = verbund


def verbund() -> Verbund:
    if _verbund is None:
        raise RuntimeError("Der Verbund (peering) hat sich nicht angemeldet.")
    return _verbund
