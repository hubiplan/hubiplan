"""Gespeicherte Import- und Exportvorlagen, die eine Mitgliedsart über ihre ID nennen.

Beitrag zu ``members/type_usage.py`` (Löschen oder Archivieren einer Art).
"""

from __future__ import annotations

from members import type_usage
from members.models import MemberType
from members.type_usage import Usage

from .models import ExportTemplate, ImportJob, ImportTemplate


def _mapped_ids(value_mapping) -> set[str]:
    """IDs aus Import-Wertzuordnungen der Ziele „member_type“ und „member_type_N“."""
    ids: set[str] = set()
    for target, values in (value_mapping or {}).items():
        if (target == "member_type" or target.startswith("member_type_")) and isinstance(
            values, dict
        ):
            ids |= {str(v) for v in values.values()}
    return ids


def json_usages(member_type: MemberType) -> list[Usage]:
    pk = str(member_type.pk)
    org = member_type.organization_id
    result = []
    templates = sum(
        pk in _mapped_ids(t.value_mapping)
        for t in ImportTemplate.objects.filter(organization_id=org)
    )
    if templates:
        result.append(Usage("Import-Vorlage" if templates == 1 else "Import-Vorlagen", templates))
    jobs = sum(
        pk in _mapped_ids(j.value_mapping) for j in ImportJob.objects.filter(organization_id=org)
    )
    if jobs:
        result.append(Usage("Import" if jobs == 1 else "Importen", jobs))
    exports = sum(
        str((t.filters or {}).get("art", "")) == pk
        for t in ExportTemplate.objects.filter(organization_id=org)
    )
    if exports:
        result.append(Usage("Export-Vorlage" if exports == 1 else "Export-Vorlagen", exports))
    return result


def register() -> None:
    type_usage.register(json_usages)
