"""Was der Kern über den Baum der Einheiten wissen muss.

Mandantentrennung und Verschlüsselung brauchen drei Auskünfte über Einheiten: Art und
übergeordnete Einheit (wem gehört der Schlüssel einer Untereinheit?), den Datenbereich
(Vereine eines Dachverbands teilen ihn) und die Plattform. Das Modell der Einheiten liegt eine
Schicht höher; ``organizations`` meldet die Abfragen in seiner ``apps.py`` an, der Kern
importiert das Modell nicht.
"""

from __future__ import annotations

from collections.abc import Callable

UNIT = "unit"
FEDERATION = "federation"

_node: Callable | None = None
_scope: Callable | None = None
_platform_id: Callable | None = None


def register(*, node: Callable, scope: Callable, platform_id: Callable) -> None:
    """``node(org_id)`` liefert ``(Art, übergeordnete Einheit)`` oder ``None``,
    ``scope(org_id)`` den Datenbereich oder ``None``, ``platform_id()`` die Plattform."""
    global _node, _scope, _platform_id
    _node, _scope, _platform_id = node, scope, platform_id


def node(org_id: int) -> tuple[str, int | None] | None:
    return _node(org_id)


def scope(org_id: int) -> int | None:
    return _scope(org_id)


def platform_id() -> int:
    return _platform_id()
