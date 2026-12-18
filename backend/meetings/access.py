"""Wer Versammlungen sieht und bearbeitet (konzepte/versammlungen.md, Abschnitt 4).

Verein oder Dachverband: Rollenrechte ``meetings.view`` und ``meetings.edit``.
Untereinheit (z. B. Zug): dieselben Codes aus den Rollen der Untereinheit.
"""

from dataclasses import dataclass

from rest_framework.exceptions import PermissionDenied

from memberaccess.bereich import VEREIN_UND_DACHVERBAND, zugang
from organizations.models import Organization

MODULE = "meetings"
VIEW = "meetings.view"
EDIT = "meetings.edit"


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
        needed=VIEW,
        org_types=VEREIN_UND_DACHVERBAND,
    )


def require_edit(scope: Scope) -> None:
    if not scope.can_edit:
        raise PermissionDenied()
