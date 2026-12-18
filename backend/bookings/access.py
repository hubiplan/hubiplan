"""Wer welche Buchungskalender sieht, bucht und freigibt.

- Sehen: Leserecht auf die Art des Objekts (Material bzw. Infrastruktur) oder „Belegung“
  (``bookings.view``) für Objekte mit Buchungskalender.
- Buchen: ``bookings.view`` oder Bearbeitungsrecht auf das Objekt. Verlangt das Objekt eine
  Freigabe, ist die Buchung ohne Freigaberecht zunächst eine Anfrage.
- Freigeben und für andere eintragen: ``bookings.edit`` oder Bearbeitungsrecht auf das Objekt.
"""

from rest_framework.exceptions import PermissionDenied

from access.modules import active_modules, module_on
from materials.access import AREAS
from materials.models import MaterialItem
from memberaccess.bereich import VEREIN_UND_DACHVERBAND, zugang
from todos.access import Scope

MODULES = {"material", "infrastructure"}


def scope_for(user, org_id=None, dept_id=None):
    return zugang(
        user,
        Scope,
        org_id=org_id,
        dept_id=dept_id,
        module=lambda org: module_on(org, "bookings") and bool(MODULES & active_modules(org)),
        needed=lambda scope: bool(kinds(scope)),
        org_types=VEREIN_UND_DACHVERBAND,
        rls=lambda scope: {"todo_department_id": scope.department_id},
    )


def _module(scope, kind):
    return module_on(scope.org, AREAS[kind][0])


def kinds(scope) -> set[str]:
    """Bestandsarten, deren Buchungskalender diese Person sehen darf."""
    result = set()
    for kind, (module, area) in AREAS.items():
        if not module_on(scope.org, module):
            continue
        if {f"{area}.view", "bookings.view"} & scope.permissions:
            result.add(kind)
    return result


def items(scope):
    """Objekte mit Buchungskalender in diesem Datenbereich."""

    return MaterialItem.objects.filter(
        organization=scope.org,
        department_id=scope.department_id,
        kind__in=kinds(scope),
        deleted_at__isnull=True,
        booking_rules__enabled=True,
    )


def can_manage(scope, item) -> bool:
    return "bookings.edit" in scope.permissions or (
        f"{AREAS[item.kind][1]}.edit" in scope.permissions and _module(scope, item.kind)
    )


def can_book(scope, item) -> bool:
    if item.condition in ("defective", "retired"):
        return False
    return can_manage(scope, item) or "bookings.view" in scope.permissions


def require_book(scope, item):
    if not can_book(scope, item):
        raise PermissionDenied()


def can_see_details(scope, booking, user) -> bool:
    if can_manage(scope, booking.item) or booking.booked_by_id == user.pk:
        return True
    return booking.visibility != "board"
