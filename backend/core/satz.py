"""Satzende bei zusammengesetzten Texten (UI-/UX-Audit 17.12.2026, X-04).

Endet ein eingesetzter Wert schon mit einem Punkt („e.V.“, „2 Std.“), stünde am Satzende ein
doppelter Punkt. ``satzende`` nimmt den zweiten weg; Auslassungspunkte („…“, „...“) bleiben.
"""

import re

_DOPPELT = re.compile(r"(?<!\.)\.\.(?=[\s\"“”'’)]*$)")


def satzende(text: str) -> str:
    """„… Musterstadt e.V..“ → „… Musterstadt e.V.“; „Warte...“ bleibt."""
    return _DOPPELT.sub(".", text)
