"""Videoraum am Termin.

Termine kennen nur diese Schnittstelle. Den Raum legt ein Anbieter an, heute Nextcloud Talk im
Bereich „Anmeldung für andere Dienste“ (``oidc/nc_talk.py``); er meldet sich in seiner
``apps.py`` an. So importieren Termine diesen Bereich nicht (Konzept: Fachmodule entflechten).
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True)
class Videoraeume:
    # Hat die Einheit einen Anbieter eingerichtet?
    available: Callable[[Any], bool]
    # Raum des Termins mit Link und Passwort, sonst der fremde Videolink (oder ``None``)
    video_of: Callable[[Any], dict | None]
    # dasselbe für die Termine einer Liste: Termin-ID → Angaben
    rooms_for: Callable[[Any], dict[int, dict]]
    # Zeilen für Einladungs- und Erinnerungsmails
    mail_lines: Callable[[Any], list[str]]
    # Raum anlegen (``create(event, user)``); scheitert mit ``error``
    create: Callable[[Any, Any], Any]
    room_of: Callable[[Any], Any | None]
    # Raum löschen; ``False``, wenn der Anbieter nicht gelöscht hat
    delete: Callable[[Any, Any], bool]
    error: type[Exception]


_raeume: Videoraeume | None = None


def register(raeume: Videoraeume) -> None:
    global _raeume
    _raeume = raeume


def raeume() -> Videoraeume:
    if _raeume is None:
        raise RuntimeError("Kein Anbieter für Videoräume angemeldet.")
    return _raeume
