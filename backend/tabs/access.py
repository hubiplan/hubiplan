"""Wer das Verzehrkonto in der Verwaltung sieht und führt (nur im Verein).

Rollenrechte ``tabs.view`` (Konten sehen) und ``tabs.edit`` (Striche eintragen und
zurücknehmen, Artikel und Einstellungen); abrechnen braucht zusätzlich
``billing.edit`` und das Modul „Beiträge und Rechnungen“.
"""

from dataclasses import dataclass

from rest_framework.exceptions import PermissionDenied

from access.modules import module_on
from memberaccess.bereich import VEREIN, zugang
from organizations.models import Organization

MODULE = "tabs"
VIEW = "tabs.view"
EDIT = "tabs.edit"
BILLING = "billing.edit"


@dataclass
class Scope:
    org: Organization
    permissions: set[str]
    department_id: int | None = None

    @property
    def can_edit(self) -> bool:
        return EDIT in self.permissions

    @property
    def can_invoice(self) -> bool:
        return self.can_edit and BILLING in self.permissions and module_on(self.org, "billing")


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
