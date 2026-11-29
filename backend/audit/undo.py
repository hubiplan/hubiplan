"""Rückgängig-Angaben zu Protokolleinträgen.

Ein Protokolleintrag nennt den Änderungssatz, zu dem er gehört. Ob sich dieser noch
zurücknehmen lässt, weiß der Bereich ``changes``; er meldet das Nachschlagen in seiner
``apps.py`` an. Ohne Anmeldung bietet das Protokoll kein Rückgängig an.
"""

from __future__ import annotations

_lookup = None


def register_lookup(lookup) -> None:
    """``lookup(ids)`` liefert die Änderungssätze zu diesen Nummern als ``{nummer: satz}``."""
    global _lookup
    _lookup = lookup


def change_sets(entries) -> dict:
    ids = {e.change_set for e in entries if e.change_set}
    if not ids or _lookup is None:
        return {}
    return _lookup(ids)
