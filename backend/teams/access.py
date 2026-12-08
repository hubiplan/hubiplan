"""Wer die Mannschaften in der Verwaltung sieht und führt (nur im Verein).

Rollenrechte ``teams.view`` (Mannschaften und Kader sehen) und ``teams.edit`` (anlegen,
Kader pflegen, Saisonwechsel). Trainer, Co-Trainer und Betreuer führen ihre eigene Mannschaft
ohne Rollenrecht im Mitgliederbereich und in der App (``teams/portal.py``).
"""

from dataclasses import dataclass

from rest_framework.exceptions import NotFound, PermissionDenied

from access.modules import module_on
from access.permissions import permissions_in
from core.tenancy import scope_of, set_rls
from organizations.models import Organization

MODULE = "teams"
VIEW = "teams.view"
EDIT = "teams.edit"


@dataclass
class Scope:
    org: Organization
    permissions: set[str]

    @property
    def can_edit(self) -> bool:
        return EDIT in self.permissions

    @property
    def training_on(self) -> bool:
        return module_on(self.org, "training")


def scope_for(user, org_id) -> Scope:
    org = Organization.objects.filter(pk=org_id, type="club").first()
    if org is None:
        raise NotFound()
    scope = Scope(org, set(permissions_in(user, org)))
    # Fremde Einheit: immer 404, bevor der Modulzustand etwas verrät
    if not scope.permissions:
        raise NotFound()
    if not module_on(org, MODULE):
        raise NotFound()
    if VIEW not in scope.permissions and EDIT not in scope.permissions:
        raise PermissionDenied()
    set_rls(org.pk, user.pk, scope_id=scope_of(org.pk))
    return scope


def require_edit(scope: Scope) -> None:
    if not scope.can_edit:
        raise PermissionDenied()
