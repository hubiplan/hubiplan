"""Vereinsübernahme: Besonderheiten der Bereiche beim Einlesen ihrer Tabellen.

``datatransfer.tables.load_tables`` legt die Zeilen aller Modultabellen gleich an und kennt
keine Bereiche. Was ein Bereich anders braucht, meldet er in ``<bereich>/uebernahme.py`` an
(aufgerufen aus seiner ``apps.py``), so wie Auskunft und Löschung:

``reihenfolge(zeile)``
    Sortierschlüssel, wenn Zeilen auf Zeilen derselben Tabelle verweisen (Oberalbum vor
    Unteralbum, Gebäude vor Raum).
``nachbearbeiten(obj, user)``
    Läuft vor dem Speichern; ``False`` lässt die Zeile weg (z. B. ohne Bild, ohne Verweis).
``danach(neue_ids)``
    Läuft einmal nach dem Einlesen, wenn die Tabelle Zeilen hatte (z. B. Belegungen neu
    ausrechnen); bekommt die neuen IDs.
"""

from __future__ import annotations

from collections.abc import Callable, Iterable
from dataclasses import dataclass


@dataclass(frozen=True)
class Besonderheit:
    reihenfolge: Callable[[dict], object] | None = None
    nachbearbeiten: Callable[..., bool | None] | None = None
    danach: Callable[[Iterable[int]], None] | None = None


_tabellen: dict[str, Besonderheit] = {}


def register(
    tabelle: str,
    *,
    reihenfolge: Callable[[dict], object] | None = None,
    nachbearbeiten: Callable[..., bool | None] | None = None,
    danach: Callable[[Iterable[int]], None] | None = None,
) -> None:
    """Meldet die Besonderheiten einer Tabelle (``app.modell`` in Kleinschreibung) an."""
    _tabellen[tabelle] = Besonderheit(reihenfolge, nachbearbeiten, danach)


def ordnen(tabelle: str, zeilen: list) -> list:
    art = _tabellen.get(tabelle)
    if art is None or art.reihenfolge is None:
        return zeilen
    return sorted(zeilen, key=lambda z: art.reihenfolge(z if isinstance(z, dict) else {}))


def nachbearbeiten(tabelle: str, obj, user) -> bool:
    """False: Zeile nicht anlegen."""
    art = _tabellen.get(tabelle)
    if art is None or art.nachbearbeiten is None:
        return True
    return art.nachbearbeiten(obj, user) is not False


def danach(tabelle: str, neue_ids: Iterable[int]) -> None:
    art = _tabellen.get(tabelle)
    if art is not None and art.danach is not None:
        art.danach(neue_ids)


def angemeldet() -> set[str]:
    return set(_tabellen)
