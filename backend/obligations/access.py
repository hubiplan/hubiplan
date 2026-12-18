"""Wer den Fristenkalender sieht und pflegt: ``obligations.view`` und ``obligations.edit``.

Nur Vereine und Dachverbände, nur die Einheit selbst (keine Untereinheiten).
"""

from dataclasses import dataclass

from rest_framework.exceptions import PermissionDenied

from memberaccess.bereich import VEREIN_UND_DACHVERBAND, zugang
from organizations.models import Organization

MODULE = "obligations"
VIEW = "obligations.view"
EDIT = "obligations.edit"


@dataclass
class Scope:
    org: Organization
    permissions: set[str]
    department_id: int | None = None

    @property
    def can_edit(self) -> bool:
        return EDIT in self.permissions


def scope_for(user, org_id) -> Scope:
    return zugang(
        user,
        Scope,
        org_id=org_id,
        module=MODULE,
        needed=VIEW,
        org_types=VEREIN_UND_DACHVERBAND,
        departments=False,
    )


def require_edit(scope: Scope) -> None:
    if not scope.can_edit:
        raise PermissionDenied()
