"""Übergeordnete Einheiten einmal je Anfrage laden (Leistung 14.12.2026).

Farben, Briefbögen, Begriffe und Rechte erben von oben. ``Organization.ancestors()`` lief dafür
die Kette Ebene für Ebene über ``parent`` ab; jede Untereinheit lud dieselbe Einheit darüber
erneut (z. B. 59 gleiche Abfragen für die Liste der Untereinheiten). Innerhalb einer lesenden
Anfrage merkt sich dieses Modul darum jede übergeordnete Einheit nach ihrer Nummer.

- Nur für GET/HEAD (``KettenMiddleware``) und nur für diese Anfrage: Nichts überdauert die
  Anfrage, ein Ausrollen oder eine Änderung durch andere wirkt sofort.
- Speichert die Anfrage doch eine Einheit, wird der Speicher geleert (``vergessen``).
- Einheiten haben kein RLS (``core/tenancy.py``); der Speicher ändert also nicht, wer welche
  Zeilen sieht.
"""

from __future__ import annotations

from collections.abc import Iterator
from contextlib import contextmanager
from contextvars import ContextVar
from typing import Any

_speicher: ContextVar[dict[Any, Any] | None] = ContextVar("hubiplan_einheitenkette", default=None)

LESEND = frozenset({"GET", "HEAD"})


def speicher() -> dict[Any, Any] | None:
    """Speicher der laufenden Anfrage oder ``None`` (außerhalb lesender Anfragen)."""
    return _speicher.get()


@contextmanager
def merken() -> Iterator[None]:
    token = _speicher.set({})
    try:
        yield
    finally:
        _speicher.reset(token)


def vergessen(sender: Any = None, **_kwargs: Any) -> None:
    """Nach dem Speichern oder Löschen einer Einheit nichts Altes mehr liefern."""
    s = _speicher.get()
    if not s:
        return
    from .models import Organization

    if isinstance(sender, type) and issubclass(sender, Organization):
        s.clear()


def eltern(knoten: Any) -> Any:
    """Übergeordnete Einheit von ``knoten``; in einer Anfrage je Nummer nur einmal geladen."""
    pid = knoten.parent_id
    if pid is None:
        return None
    s = _speicher.get()
    if s is None:
        return knoten.parent
    feld = type(knoten)._meta.get_field("parent")
    oben = s.get(("org", pid))
    if oben is None:
        oben = knoten.parent
        s[("org", pid)] = oben
    elif not feld.is_cached(knoten):
        feld.set_cached_value(knoten, oben)
    return oben


def gemerkt(schluessel: Any, laden: Any) -> Any:
    """Wert für ``schluessel`` aus dem Speicher der Anfrage, sonst ``laden()`` (und merken)."""
    s = _speicher.get()
    if s is None:
        return laden()
    if schluessel not in s:
        s[schluessel] = laden()
    return s[schluessel]


class KettenMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        if request.method not in LESEND:
            return self.get_response(request)
        with merken():
            return self.get_response(request)
