"""Wer die Mannschaften in der Verwaltung sieht und führt (nur im Verein).

Rollenrechte ``teams.view`` (Mannschaften und Kader sehen) und ``teams.edit`` (anlegen,
Kader pflegen, Saisonwechsel). Trainer, Co-Trainer und Betreuer führen ihre eigene Mannschaft
ohne Rollenrecht im Mitgliederbereich und in der App (``teams/portal.py``).
"""

from dataclasses import dataclass

from rest_framework.exceptions import PermissionDenied

from access.modules import module_on
from memberaccess.bereich import VEREIN, zugang
from organizations.models import Organization

MODULE = "teams"
VIEW = "teams.view"
EDIT = "teams.edit"


@dataclass
class Scope:
    org: Organization
    permissions: set[str]
    department_id: int | None = None

    @property
    def can_edit(self) -> bool:
        return EDIT in self.permissions

    @property
    def training_on(self) -> bool:
        return module_on(self.org, "training")


def scope_for(user, org_id) -> Scope:
    return zugang(
        user,
        Scope,
        org_id=org_id,
        module=MODULE,
        needed=(VIEW, EDIT),
        org_types=VEREIN,
        departments=False,
    )


def require_edit(scope: Scope) -> None:
    if not scope.can_edit:
        raise PermissionDenied()
