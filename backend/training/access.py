"""Wer Training und Anwesenheit in der Verwaltung sieht und erfasst.

Verein: Rollenrechte ``training.view`` und ``training.edit``.
Untereinheit (z. B. Zug): dieselben Codes aus den Rollen der Untereinheit.
"""

from dataclasses import dataclass

from rest_framework.exceptions import NotFound, PermissionDenied

from access.modules import module_on
from access.permissions import permissions_in
from core.tenancy import scope_of, set_rls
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
    if dept_id is not None:
        from memberaccess.services import department_contexts

        ctx = department_contexts(user).get(int(dept_id))
        if ctx is None:
            raise NotFound()
        scope = Scope(ctx.club, ctx.department.pk, set(ctx.permissions))
    else:
        org = Organization.objects.filter(pk=org_id, type="club").first()
        if org is None:
            raise NotFound()
        scope = Scope(org, None, set(permissions_in(user, org)))
    # Fremde Einheit: immer 404, bevor der Modulzustand etwas verrät
    if not scope.permissions:
        raise NotFound()
    if not module_on(scope.org, MODULE):
        raise NotFound()
    if VIEW not in scope.permissions and EDIT not in scope.permissions:
        raise PermissionDenied()
    set_rls(scope.org.pk, user.pk, scope_id=scope_of(scope.org.pk))
    return scope


def require_edit(scope: Scope) -> None:
    if not scope.can_edit:
        raise PermissionDenied()


def shooting_on(org: Organization) -> bool:
    """Schießbuch und Nachweis nach § 14 WaffG gibt es zusätzlich mit dem Modul „Schießsport“."""
    return module_on(org, "shooting")
