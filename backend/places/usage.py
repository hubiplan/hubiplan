"""Wo Ortsnamen eingetippt werden (Vorschläge unter Einstellungen › Orte).

Orte sind eine Grundlage und kennen die Bereiche nicht, die sie nutzen. Termine, Wettbewerbe
und Helferdienste melden hier an, wie sie ihre zuletzt eingetippten Orte liefern:
``register(quelle)``, ``quelle(org, seit)`` gibt Paare ``(Ort, Anschrift)`` zurück.
"""

from __future__ import annotations

import datetime
from collections import Counter
from collections.abc import Callable, Iterable

Source = Callable[[object, datetime.datetime], Iterable[tuple[str, str]]]

_SOURCES: list[Source] = []


def register(source: Source) -> None:
    if source not in _SOURCES:
        _SOURCES.append(source)


def used(org, since: datetime.datetime) -> Counter:
    """Wie oft Ort und Anschrift zuletzt eingetippt wurden."""
    seen: Counter = Counter()
    for source in _SOURCES:
        for location, address in source(org, since):
            seen[((location or "").strip(), (address or "").strip())] += 1
    return seen
