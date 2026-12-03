"""Anschluss des Verbunds (``peering``) an Rechnungen und Beitragsläufe.

Liegt der Verein eines Dachverbands auf einer anderen Instanz, gehen Rechnungen und ihr
Zahlstand dorthin, und die Beitragsrechnung nimmt die gemeldeten Zahlen des Vereins. Der Verbund
baut darauf auf und meldet diese Aufrufe in ``peering/apps.py`` an; so importieren Rechnungen den
Verbund nicht (Konzept: Fachmodule entflechten).
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True)
class Verbund:
    invoice_finalized: Callable[[Any], None]
    invoice_cancelled: Callable[[Any], None]
    invoice_paid_changed: Callable[[Any], None]
    # Gemeldete Zahlen eines fernen Vereins (``None``: keine Meldung)
    counts_for: Callable[[Any, Any, Any, list], dict | None]


_verbund: Verbund | None = None


def register(verbund: Verbund) -> None:
    global _verbund
    _verbund = verbund


def verbund() -> Verbund:
    if _verbund is None:
        raise RuntimeError("Der Verbund (peering) hat sich nicht angemeldet.")
    return _verbund
