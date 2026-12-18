"""Zugang zu einem Bereich der Verwaltung: eine Prüfung in fester Reihenfolge.

Bereiche mit eigener ``<bereich>/access.py`` (Pinnwand, Training, Versammlungen …) rufen
``zugang()`` auf, statt die Prüfung selbst zu schreiben. Die Reihenfolge ist für alle gleich:

1. Einheit laden: Untereinheit über ``dept_id`` (wenn der Bereich Untereinheiten kennt), sonst
   Verein oder Dachverband über ``org_id`` mit erlaubter Art. Fehlt sie: 404.
2. Keine Rolle in der Einheit: 404. Eine fremde Einheit verrät so weder, dass es sie gibt,
   noch welche Module sie eingeschaltet hat (Gesamtaudit 08.11. GA8-05).
3. Modul abgeschaltet: 404.
4. Recht fehlt: 403.
5. Erst dann die RLS-Variablen setzen.

Ansichten ohne eigenen Bereichszugang nutzen ``access.api_base.OrgScopedMixin`` (Einheit) oder
``memberaccess.views.DepartmentScopedMixin`` (Untereinheit) mit derselben Reihenfolge.
"""

from __future__ import annotations

from collections.abc import Callable, Iterable
from typing import Any

from rest_framework.exceptions import NotFound, PermissionDenied

from access.modules import module_on
from access.permissions import permissions_in
from core.tenancy import scope_of, set_rls
from organizations.models import Organization

from .services import department_contexts

VEREIN = ("club",)
VEREIN_UND_DACHVERBAND = ("club", "federation")


def darf(permissions: set[str], needed: str | tuple[str, ...] | None) -> bool:
    """Genügen die Rechte? ``needed``: ein Code, ein Tupel (eines genügt) oder None."""
    if not needed:
        return True
    if isinstance(needed, str):
        return needed in permissions
    return bool(permissions & set(needed))


def zugang[S](
    user,
    scope_class: Callable[..., S],
    *,
    org_id=None,
    dept_id=None,
    module: str | Iterable[str] | Callable[[Organization], bool] | None = None,
    needed: str | tuple[str, ...] | Callable[[S], bool] | None = None,
    org_types: tuple[str, ...] | None = VEREIN,
    departments: bool = True,
    rls: Callable[[S], dict[str, Any]] | None = None,
) -> S:
    """Einheit laden, in fester Reihenfolge prüfen, RLS setzen; gibt den Bereichszugang zurück.

    ``scope_class`` wird mit ``org``, ``department_id`` und ``permissions`` angelegt.
    ``module``: ein Modul, mehrere (alle müssen an sein) oder eine Prüfung der Einheit.
    ``needed``: Rechtecode, Tupel (eines genügt) oder eine Prüfung auf dem Zugang.
    ``org_types`` None: jede Art.
    ``departments`` False: Untereinheiten antworten mit 404. ``rls``: weitere RLS-Werte.
    """
    if dept_id is not None:
        if not departments:
            raise NotFound()
        ctx = department_contexts(user).get(int(dept_id))
        if ctx is None:
            raise NotFound()
        org, department_id, permissions = ctx.club, ctx.department.pk, set(ctx.permissions)
    else:
        units = Organization.objects.filter(pk=org_id)
        if org_types is not None:
            units = units.filter(type__in=org_types)
        org = units.first()
        if org is None:
            raise NotFound()
        department_id, permissions = None, set(permissions_in(user, org))
    if not permissions:
        raise NotFound()
    if callable(module):
        module_ok = module(org)
    else:
        modules = (module,) if isinstance(module, str) else tuple(module or ())
        module_ok = all(module_on(org, name) for name in modules)
    if not module_ok:
        raise NotFound()
    scope = scope_class(org=org, department_id=department_id, permissions=permissions)
    allowed = needed(scope) if callable(needed) else darf(permissions, needed)
    if not allowed:
        raise PermissionDenied()
    set_rls(org.pk, user.pk, scope_id=scope_of(org.pk), **(rls(scope) if rls else {}))
    return scope
