"""Speicherplatz und Aufräumen der Ablage, ohne die Bereiche zu kennen, die Dateien ablegen.

Das Speicherbudget eines Vereins gilt für alle hochgeladenen Dateien: Dokumente, aber auch
Fotos am Material, am Schwarzen Brett, Anhänge an Aufgaben und Unterlagen zu Partnern. Diese
Bereiche bauen auf der Ablage auf und melden in ihrer ``apps.py`` an, wie viel Platz sie in
einer Einheit belegen (``register_usage``). Wer Dateien der Ablage noch kennt (der
Rückgängig-Speicher), meldet sie mit ``register_kept_files`` an; das Aufräumen lässt sie liegen.
"""

from __future__ import annotations

import datetime
from collections.abc import Callable

from django.apps import apps
from django.db.models import Sum

_usage: dict[str, tuple[str, dict]] = {}
_kept: dict[str, Callable] = {}


def register_usage(name: str, model: str, **filters) -> None:
    """Dateien dieses Bereichs zählen mit: Modell (``app.Model``) mit Spalten
    ``organization`` und ``size``, auf Wunsch nur die Zeilen mit ``filters``."""
    _usage[name] = (model, filters)


def register_kept_files(name: str, fn: Callable) -> None:
    """``fn(since) -> set[str]``: Dateien der Ablage, die seit ``since`` noch gebraucht werden."""
    _kept[name] = fn


def usage_names() -> set[str]:
    return set(_usage)


def usage(org) -> int:
    return sum(
        size_sum(apps.get_model(model), org, **filters) for model, filters in _usage.values()
    )


def kept_files(since: datetime.datetime) -> set[str]:
    names: set[str] = set()
    for fn in _kept.values():
        names |= fn(since)
    return names


def size_sum(model, org, **filters) -> int:
    """Summe der Spalte ``size`` eines Modells in der Einheit."""
    return model.objects.filter(organization=org, **filters).aggregate(s=Sum("size"))["s"] or 0
