"""Terminverknüpfung gewährt niemals zusätzliche Kalender- oder Aufgabenrechte."""

from django.shortcuts import get_object_or_404
from rest_framework.exceptions import PermissionDenied

from core.tenancy import rls_bypass
from events import services


def viewer_for(user, scope):
    if "events.view" not in scope.permissions or not services.module_on(scope.org):
        return None
    if scope.department_id:
        from memberaccess.services import department_contexts

        ctx = department_contexts(user).get(scope.department_id)
        return services.department_viewer(ctx) if ctx else None
    return services.org_viewer(user, scope.org, scope.permissions)


def validate_event(user, scope, value):
    if value is None:
        return None
    viewer = viewer_for(user, scope)
    if viewer is None:
        raise PermissionDenied()
    # Nur der eigene Kalender; geteilte fremde Termine bleiben unverändert fremd.
    return get_object_or_404(
        viewer.events(), pk=value, organization=scope.org, department_id=scope.department_id
    )


def preload_events(todos, user, scope, memo: dict) -> None:
    """Verknüpfte Termine einer Aufgabenliste mit einer Abfrage statt einer je Aufgabe
    (Leistung 14.12.2026). Dieselbe Sichtbarkeitsprüfung wie ``event_data``."""
    ids = {t.event_id for t in todos if t.event_id is not None}
    if not ids:
        return
    viewer = viewer_for(user, scope)
    found = {e.pk: e for e in viewer.events().filter(pk__in=ids)} if viewer else {}
    memo["termine"] = {pk: found.get(pk) for pk in ids}  # None: nicht sichtbar


def event_data(todo, user, scope, memo: dict | None = None):
    if todo.event_id is None:
        return None
    vorab = (memo or {}).get("termine")
    if vorab is not None and todo.event_id in vorab:
        event = vorab[todo.event_id]
    else:
        viewer = viewer_for(user, scope)
        event = viewer.events().filter(pk=todo.event_id).first() if viewer else None
    if event is None:
        return {"available": False}
    return {
        "available": True,
        "id": event.pk,
        "title": event.title,
        "starts_at": event.starts_at,
        "cancelled": event.is_cancelled,
    }


def detach_deleted_event(sender, instance, **kwargs):
    from django.db.models import F

    from .models import Todo

    # Nur Beziehungsmetadaten, keine privaten Inhalte. Eine private Verknüpfung
    # darf weder das Löschen eines Termins verhindern noch dabei sichtbar werden.
    with rls_bypass():
        Todo.objects.filter(event=instance).update(event=None, version=F("version") + 1)
