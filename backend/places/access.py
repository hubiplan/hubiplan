"""Wer Orte sieht und speichert.

Lesen: jede Rolle der Einheit (die Orte erscheinen in vielen Formularen).
Speichern: wer Termine, Wettbewerbe, Helferdienste oder Versammlungen bearbeiten oder die
Einstellungen ändern darf. Untereinheiten speichern in die Orte ihres Vereins; ändern und
löschen kann man Orte nur im Verein bzw. Dachverband selbst.
"""

from dataclasses import dataclass

from rest_framework.exceptions import PermissionDenied

from memberaccess.bereich import VEREIN_UND_DACHVERBAND, zugang
from organizations.models import Organization

EDITORS = frozenset(
    {
        "events.edit",
        "competitions.edit",
        "helpers.edit",
        "meetings.edit",
        "settings.edit",
    }
)


@dataclass
class Scope:
    org: Organization
    department_id: int | None
    permissions: set[str]

    @property
    def can_edit(self) -> bool:
        return bool(EDITORS & self.permissions)

    @property
    def can_manage(self) -> bool:
        """Ändern und löschen: nur im Verein bzw. Dachverband selbst."""
        return self.department_id is None and self.can_edit


def scope_for(user, org_id=None, dept_id=None) -> Scope:
    # Lesen: jede Rolle der Einheit
    return zugang(user, Scope, org_id=org_id, dept_id=dept_id, org_types=VEREIN_UND_DACHVERBAND)


def require_edit(scope: Scope) -> None:
    if not scope.can_edit:
        raise PermissionDenied()


def require_manage(scope: Scope) -> None:
    if not scope.can_manage:
        raise PermissionDenied()
