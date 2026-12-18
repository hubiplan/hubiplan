"""Wer Training und Anwesenheit in der Verwaltung sieht und erfasst.

Verein: Rollenrechte ``training.view`` und ``training.edit``.
Untereinheit (z. B. Zug): dieselben Codes aus den Rollen der Untereinheit.
"""

from dataclasses import dataclass

from rest_framework.exceptions import PermissionDenied

from access.modules import module_on
from memberaccess.bereich import VEREIN, zugang
from organizations.models import Organization

MODULE = "training"
VIEW = "training.view"
EDIT = "training.edit"


@dataclass
class Scope:
    org: Organization
    department_id: int | None
    permissions: set[str]

    @property
    def can_edit(self) -> bool:
        return EDIT in self.permissions


def scope_for(user, org_id=None, dept_id=None) -> Scope:
    return zugang(
        user,
        Scope,
        org_id=org_id,
        dept_id=dept_id,
        module=MODULE,
        needed=(VIEW, EDIT),
        org_types=VEREIN,
    )


def require_edit(scope: Scope) -> None:
    if not scope.can_edit:
        raise PermissionDenied()


def shooting_on(org: Organization) -> bool:
    """Schießbuch und Nachweis nach § 14 WaffG gibt es zusätzlich mit dem Modul „Schießsport“."""
    return module_on(org, "shooting")
