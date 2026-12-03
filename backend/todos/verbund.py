"""Was die Aufgaben vom Verbund brauchen (Anmeldung in ``peering/apps.py``).

Aufgaben lassen sich mit gekoppelten Instanzen teilen (``todos/remote.py``). Der Verbund baut
auf den Aufgaben auf und meldet hier an, womit sie Freigaben prüfen, Meldungen einreihen,
fremde Instanzen fragen und eine Kopplung abgleichen. Fehler kommen aus ``core.verbund``.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass


@dataclass(frozen=True)
class Verbund:
    # coupling -> dict: was die andere Seite angenommen hat ({"todos": …})
    accepted: Callable
    # (coupling, kind, data) -> None: Meldung an die andere Instanz einreihen
    enqueue: Callable
    # (peer, path, data) -> dict: Anfrage an die andere Instanz (wirft PeerError)
    call: Callable
    # coupling -> int: Kopplung jetzt abgleichen
    sync: Callable


_verbund: Verbund | None = None


def register(verbund: Verbund) -> None:
    global _verbund
    _verbund = verbund


def verbund() -> Verbund:
    if _verbund is None:
        raise RuntimeError("Kein Verbund angemeldet (peering/apps.py)")
    return _verbund


def coupling_model():
    """Kopplungen über den Verweis an der Freigabe, ohne den Verbund zu importieren."""
    from .models import TodoRemoteShare

    return TodoRemoteShare._meta.get_field("coupling").related_model
