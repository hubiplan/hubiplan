"""Wo wird eine Mitgliedsart verwendet? Entscheidet über Löschen oder Archivieren.

Geprüft werden alle Verweise in der Datenbank (per Introspektion, damit neue
Module automatisch mitzählen) und angemeldete Stellen, die eine Art über ihre
ID in JSON ablegen (Import-Wertzuordnungen, Export-Filter in ``exchange/type_usage.py``).
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass

from core.tenancy import rls_bypass

from .models import MemberType

# Lesbare Texte für bekannte Verweise: (Einzahl, Mehrzahl)
LABELS = {
    "members.membertypeassignment": ("Mitgliedszeitraum", "Mitgliedszeiträumen"),
    "members.transferrequest": ("Wechselanfrage", "Wechselanfragen"),
    "billing.feerate": ("Beitragssatz", "Beitragssätzen"),
    "billing.agerate": ("Altersstufe", "Altersstufen"),
}


@dataclass
class Usage:
    label: str
    count: int

    @property
    def text(self) -> str:
        return f"in {self.count} {self.label} verwendet"


def _db_usages(member_type: MemberType) -> list[Usage]:
    result = []
    for rel in _relations():
        model = rel.related_model
        count = model._base_manager.filter(**{rel.field.name: member_type}).count()
        if not count:
            continue
        key = model._meta.label_lower
        one, many = LABELS.get(
            key, (str(model._meta.verbose_name), str(model._meta.verbose_name_plural))
        )
        result.append(Usage(one if count == 1 else many, count))
    return result


def _db_used_ids(types: list[MemberType]) -> set[int]:
    used: set[int] = set()
    for rel in _relations():
        field = rel.field
        used |= set(
            rel.related_model._base_manager.filter(**{f"{field.name}__in": types})
            .values_list(field.attname, flat=True)
            .distinct()
        )
    return used


def _relations():
    # include_hidden: auch Verweise mit related_name="+" (z. B. Mitgliedszeiträume)
    return [
        f
        for f in MemberType._meta.get_fields(include_hidden=True)
        if f.auto_created and not f.concrete and (f.one_to_many or f.one_to_one)
    ]


# Weitere Stellen, die eine Art nicht per Fremdschlüssel nennen (z. B. Import-/Exportvorlagen in
# ``exchange``); die Bereiche melden sie in ihrer ``apps.py`` an.
_sources: list[Callable[[MemberType], list[Usage]]] = []
# Dieselben Stellen für viele Arten auf einmal (Liste der Mitgliedsarten): IDs der verwendeten
_many: list[Callable[[list[MemberType]], set[int]]] = []


def register(
    source: Callable[[MemberType], list[Usage]],
    many: Callable[[list[MemberType]], set[int]] | None = None,
) -> None:
    if source not in _sources:
        _sources.append(source)
    if many is not None and many not in _many:
        _many.append(many)


def usages(member_type: MemberType) -> list[Usage]:
    # Ohne RLS zählen: auch Verweise, die die eigene Organisation nicht sieht
    # (z. B. Wechselanfragen), sollen ein Löschen verhindern.
    with rls_bypass():
        return _db_usages(member_type) + [u for source in _sources for u in source(member_type)]


def used_ids(types: list[MemberType]) -> set[int]:
    """IDs der Arten, die irgendwo verwendet werden; wie ``bool(usages(art))`` je Art, aber mit
    einer Abfrage je Verweis statt je Verweis und Art (Leistung 14.12.2026)."""
    if not types:
        return set()
    with rls_bypass():
        used = _db_used_ids(types)
        for many in _many:
            used |= many(types)
    return used
