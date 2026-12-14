"""Empfängerauswahl, Freigaben und verantwortliche Konten."""

from django.db.models import F
from django.utils.translation import gettext
from rest_framework.exceptions import PermissionDenied, ValidationError

from access.models import Role, RoleAssignment
from access.permissions import permissions_in
from accounts.models import User
from audit.log import record
from core.change_context import active, suppress
from core.tenancy import rls_bypass, tenant_context
from memberaccess.models import PortalAccess
from organizations.models import Organization

from .access import can_take_over, local_task, shares_for
from .models import TodoShare


def _sees_tasks(user, scope, memo: dict) -> bool:
    """Wie ``scope_for`` (Aufgaben sichtbar?), ohne Sitzungsvariablen zu setzen und mit
    gemerkten Abteilungsrechten je Konto: Die Auswahl fragt das für jedes Konto in jeder
    Einheit ab (Gesamtaudit 11.11., P-06)."""
    if scope.department_id is not None:
        from memberaccess.services import department_contexts

        key = ("abteilungen", user.pk)
        if key not in memo:
            memo[key] = department_contexts(user)
        ctx = memo[key].get(int(scope.department_id))
        return ctx is not None and "todos.view" in ctx.permissions
    return "todos.view" in permissions_in(user, scope.org)


def prepare_choices(targets, memo: dict) -> dict:
    """Für die Empfängerauswahl je Einheit einmal statt je Untereinheit: Rollen nach
    Untereinheit und die Kandidaten von ``eligible_users`` (Leistung 14.12.2026)."""
    roles: dict[tuple[int, int | None], list] = {}
    for org_id in dict.fromkeys(t.org.pk for t in targets):
        with tenant_context(org_id):
            for role in Role.all_objects.filter(organization_id=org_id):
                roles.setdefault((org_id, role.department_id), []).append(role)
            preload_candidates([t for t in targets if t.org.pk == org_id], memo)
    return roles


def preload_candidates(scopes, memo: dict) -> None:
    """Kandidaten von ``eligible_users`` für viele Untereinheiten derselben Einheit in zwei
    Abfragen statt zwei je Untereinheit (Leistung 14.12.2026). Läuft im Kontext dieser Einheit,
    wie die einzelnen Abfragen in ``eligible_users``."""
    depts = [s for s in scopes if s.department_id]
    if not depts:
        return
    org = depts[0].org
    ids: dict[int, set[int]] = {int(s.department_id): set() for s in depts}
    by_membership: dict[int, set[int]] = {}
    rows = (
        RoleAssignment.all_objects.active()
        .filter(organization=org, role__department_id__in=list(ids))
        .values_list("role__department_id", "user_id", "membership_id")
    )
    for dept_id, user_id, membership_id in rows:
        if user_id is not None:
            ids[dept_id].add(user_id)
        if membership_id is not None:
            by_membership.setdefault(membership_id, set()).add(dept_id)
    if by_membership:
        for membership_id, user_id in PortalAccess.objects.filter(
            membership_id__in=list(by_membership)
        ).values_list("membership_id", "user_id"):
            for dept_id in by_membership[membership_id]:
                ids[dept_id].add(user_id)
    for dept_id, found in ids.items():
        memo[("kandidaten", org.pk, dept_id)] = found
        if not found:
            memo[("einheit", org.pk, dept_id)] = []


def eligible_users(scope, memo: dict | None = None):
    """Aktive Konten, die in der Einheit Aufgaben sehen. ``memo``: über mehrere Einheiten
    einer Anfrage geteilt (Konten und Abteilungsrechte werden nur einmal geladen)."""
    memo = {} if memo is None else memo
    unit = ("einheit", scope.org.pk, scope.department_id)
    if unit in memo:
        return memo[unit]
    vorab = memo.get(("kandidaten", scope.org.pk, scope.department_id))
    if vorab is not None:
        ids = set(vorab)
    else:
        assignments = RoleAssignment.all_objects.active().filter(
            organization=scope.org,
            role__department_id=scope.department_id,
        )
        ids = set(assignments.filter(user__isnull=False).values_list("user_id", flat=True))
        if scope.department_id:
            memberships = assignments.filter(membership__isnull=False).values("membership_id")
            ids.update(
                PortalAccess.objects.filter(membership_id__in=memberships).values_list(
                    "user_id", flat=True
                )
            )
    if not ids:
        memo[unit] = []
        return []
    users = []
    for user in User.objects.filter(pk__in=ids, is_active=True).order_by("email"):
        with tenant_context(scope.org.pk, user.pk):
            if _sees_tasks(user, scope, memo):
                users.append(user)
    memo[unit] = users
    return users


def participants(todo, scope, memo: dict | None = None):
    result = {}
    for user in eligible_users(scope, memo):
        entries = _shares(todo, user, scope, memo)
        if entries or (local_task(todo, scope) and user.pk in {todo.owner_id, todo.created_by_id}):
            result[user.pk] = {
                "user": user,
                "edit": user.pk == todo.owner_id or any(s.level == "edit" for s in entries),
                "responsible": any(s.responsible for s in entries),
            }
    return result


def _shares(todo, user, scope, memo):
    """Freigaben des Kontos für diese Aufgabe. Mit ``memo`` (Aufgabenliste) einmal je Konto
    für die ganze Einheit geladen, mit denselben Sitzungsvariablen (Leistung 14.12.2026)."""
    if memo is None:
        with tenant_context(scope.org.pk, user.pk):
            return list(shares_for(user, scope).filter(todo=todo))
    key = ("freigaben", scope.org.pk, scope.department_id, user.pk)
    if key not in memo:
        with tenant_context(scope.org.pk, user.pk):
            memo[key] = list(shares_for(user, scope))
    return [s for s in memo[key] if s.todo_id == todo.pk]


def replace_shares(todo, user, scope, values):
    if (
        not local_task(todo, scope)
        or todo.owner_id != user.pk
        or "todos.edit" not in scope.permissions
    ):
        raise PermissionDenied()
    todo._refresh_reminders = True
    from .targets import target_scope

    targets = {}
    rows = []
    seen = set()
    for value in values:
        target = target_scope(scope, value)
        if todo.distributed and (target.org.pk, target.department_id) != (
            scope.org.pk,
            scope.department_id,
        ):
            raise ValidationError(
                gettext("Kopien können nur innerhalb ihrer eigenen Einheit geteilt werden.")
            )
        unit = (target.org.pk, target.department_id)
        if unit not in targets:
            with tenant_context(target.org.pk):
                targets[unit] = (
                    {u.pk for u in eligible_users(target)},
                    set(
                        Role.all_objects.filter(
                            organization=target.org, department_id=target.department_id
                        ).values_list("pk", flat=True)
                    ),
                )
        allowed_users, roles = targets[unit]
        user_id, role_id = value.get("user"), value.get("role")
        if bool(user_id) == bool(role_id) or value.get("level", "view") not in {"view", "edit"}:
            raise ValidationError(gettext("Ungültige Aufgabenfreigabe."))
        if user_id and user_id not in allowed_users or role_id and role_id not in roles:
            raise ValidationError(gettext("Dieser Empfänger hat keinen passenden Zugang."))
        key = (user_id, role_id, *unit)
        if key in seen:
            raise ValidationError(gettext("Dieser Empfänger ist bereits ausgewählt."))
        seen.add(key)
        rows.append(
            TodoShare(
                organization=todo.organization,
                todo=todo,
                user_id=user_id,
                role_id=role_id,
                target_org=target.org,
                target_department_id=target.department_id,
                level=value.get("level", "view"),
                responsible=value.get("responsible", False),
            )
        )
    previous = set(all_participants(todo))
    # Freigaben werden nicht durch allgemeines Rückgängig wiederhergestellt.
    with suppress():
        todo.shares.all().delete()
        TodoShare.objects.bulk_create(rows)
    if todo.shared and not rows:
        record(todo.organization, user, "update", todo)
    from .models import TodoPortalPublication

    todo.shared = (
        bool(rows)
        or TodoPortalPublication.objects.filter(todo=todo, active=True).exists()
        or todo.remote_shares.filter(active=True).exists()
    )
    if not rows and todo.owner_id != todo.created_by_id:
        raise ValidationError(gettext("Eine übertragene Aufgabe muss geteilt bleiben."))
    ctx = active()
    if ctx:
        ctx.block(gettext("Freigaben lassen sich nicht rückgängig machen."))
    return set(all_participants(todo)) - previous


def all_participants(todo):

    from .access import Scope

    with rls_bypass():
        units = set(todo.shares.values_list("target_org_id", "target_department_id"))
    units.add((todo.organization_id, todo.department_id))
    result = {}
    for org_id, dept_id in units:
        with tenant_context(org_id):
            scope = Scope(Organization.objects.get(pk=org_id), dept_id, set())
            for uid, entry in participants(todo, scope).items():
                current = result.setdefault(uid, {**entry, "scope": scope})
                current["edit"] |= entry["edit"]
                current["responsible"] |= entry["responsible"]
    return result


def transfer_owner(todo, user, scope, owner_id):
    if not local_task(todo, scope):
        raise PermissionDenied()
    if todo.owner_id != user.pk and not can_take_over(todo, user, scope):
        raise PermissionDenied()
    ctx = active()
    if ctx:
        ctx.block(gettext("Verantwortung lässt sich nicht rückgängig übertragen."))
    if owner_id == user.pk and can_take_over(todo, user, scope):
        assign_series_owner(todo, owner_id)
        todo.owner = user
        return
    available = participants(todo, scope)
    if owner_id not in available or not available[owner_id]["edit"]:
        raise ValidationError(
            gettext("Das verantwortliche Konto muss beteiligt sein und bearbeiten dürfen.")
        )
    todo.owner_id = owner_id
    assign_series_owner(todo, owner_id)


def assign_series_owner(todo, owner_id):
    if not todo.series_id:
        return
    from .models import Todo, TodoSeries

    # Keine privaten früheren Ausgaben durch eine Übertragung offenlegen.
    with rls_bypass(), suppress():
        rows = Todo.objects.filter(series_id=todo.series_id, withdrawn=False)
        if rows.filter(shared=False).exists():
            raise ValidationError(
                gettext(
                    "Die Serie enthält private Ausgaben. "
                    "Bitte deren Freigaben zuerst ausdrücklich prüfen."
                )
            )
        rows.exclude(pk=todo.pk).update(owner_id=owner_id, version=F("version") + 1)
        series = TodoSeries.objects.select_for_update().get(pk=todo.series_id)
        series.owner_id = owner_id
        series.shares = list(
            todo.shares.order_by("pk").values(
                "user_id",
                "role_id",
                "target_org_id",
                "target_department_id",
                "level",
                "responsible",
            )
        )
        series.version += 1
        series.save()


def log_change(todo, user, action):
    if todo.shared:
        with tenant_context(todo.organization_id, user.pk):
            record(todo.organization, user, action, todo)
