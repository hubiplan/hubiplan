"""Wer die Datenschutz-Werkzeuge sieht und pflegt: ``privacy.view`` und ``privacy.edit``.

Nur Vereine und Dachverbände, nur die Einheit selbst (keine Untereinheiten). Kein
abschaltbares Modul: Das Verzeichnis braucht jeder Verein mit Mitgliederdaten.
"""

from dataclasses import dataclass

from rest_framework.exceptions import PermissionDenied

from memberaccess.bereich import VEREIN_UND_DACHVERBAND, zugang
from organizations.models import Organization

VIEW = "privacy.view"
EDIT = "privacy.edit"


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
        needed=VIEW,
        org_types=VEREIN_UND_DACHVERBAND,
        departments=False,
    )


def require_edit(scope: Scope) -> None:
    if not scope.can_edit:
        raise PermissionDenied()
