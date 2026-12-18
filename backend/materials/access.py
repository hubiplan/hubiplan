from access.modules import module_on
from memberaccess.bereich import VEREIN_UND_DACHVERBAND, zugang
from todos.access import Scope

# Bestandsart → (Modul, Rechtebereich)
AREAS = {"material": ("material", "material"), "facility": ("infrastructure", "infrastructure")}


def scope_for(user, org_id=None, dept_id=None, *, write=False, kind="material"):
    module, area = AREAS[kind]
    scope = zugang(
        user,
        Scope,
        org_id=org_id,
        dept_id=dept_id,
        module=module,
        needed=f"{area}.edit" if write else f"{area}.view",
        org_types=VEREIN_UND_DACHVERBAND,
        rls=lambda scope: {"todo_department_id": scope.department_id},
    )
    scope.kind = kind
    if "todos.view" in scope.permissions:
        # Auch die eingeschränkte „Ansicht als Rolle“ für private Aufgaben übernehmen.
        from todos.access import scope_for as todo_scope

        todo_scope(user, org_id, dept_id)
    return scope


def items(scope, *, trash=False, kind=None):
    from .models import MaterialItem

    return MaterialItem.objects.filter(
        organization=scope.org,
        department_id=scope.department_id,
        kind=kind or getattr(scope, "kind", "material"),
        deleted_at__isnull=not trash,
    )


def facilities_enabled(scope):
    return module_on(scope.org, "infrastructure")


def facilities(scope):
    """Infrastruktur als Standort oder Zugehörigkeit (nur Bezeichnung sichtbar)."""
    from .models import MaterialItem

    if not facilities_enabled(scope):
        return MaterialItem.objects.none()
    return items(scope, kind="facility").exclude(condition="retired")


def can_view(scope, kind):
    module, area = AREAS[kind]
    return module_on(scope.org, module) and f"{area}.view" in scope.permissions


def members(scope):
    from members.models import Membership, today

    qs = Membership.objects.filter(organization=scope.org, purged_at__isnull=True)
    if "members.view" not in scope.permissions:
        return qs.none()
    if scope.department_id:
        from members.models import DepartmentMembership

        ids = DepartmentMembership.objects.filter(
            organization=scope.org,
            department_id=scope.department_id,
            valid_from__lte=today(),
        ).exclude(valid_until__lt=today())
        qs = qs.filter(pk__in=ids.values("membership_id"))
    return qs.select_related("person")


def events(user, scope):
    from events.models import Event
    from todos.event_links import viewer_for

    viewer = viewer_for(user, scope)
    return viewer.events().filter(organization=scope.org) if viewer else Event.objects.none()


def documents(scope):
    from todos.attachments import documents_for

    return documents_for(scope).filter(organization=scope.org)


def todos(user, scope):
    from todos.access import visible
    from todos.models import Todo
    from todos.remote import fresh_rows

    if "todos.view" not in scope.permissions:
        return Todo.objects.none()
    qs = visible(user, scope).filter(organization=scope.org)
    if not hasattr(scope, "_material_common_ids"):
        common = qs.filter(remote_mode="common").select_related("remote_origin__coupling")
        # Wie in der Aufgabenansicht: nur aktuell bestätigte gemeinsame Inhalte zeigen.
        # Der Scope lebt nur für diese Anfrage; mehrere Verweise teilen die Prüfung.
        scope._material_common_ids = [todo.pk for todo in fresh_rows(common)]
    return qs.exclude(remote_mode="common") | qs.filter(pk__in=scope._material_common_ids)
