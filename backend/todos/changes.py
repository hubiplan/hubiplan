"""Aufgabe anlegen und ändern: die Schritte, ohne HTTP.

Sperre, Sichtbarkeit, Eingabeprüfung und der Versionsvergleich bleiben in der View
(``views.TodoListView``, ``views.TodoDetailView``).
"""

from __future__ import annotations

from django.core.exceptions import ValidationError as ModelValidationError
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import PermissionDenied

from core.change_context import active
from core.tenancy import rls_bypass

from .access import can_delete
from .models import Todo
from .sharing import log_change, replace_shares, transfer_owner


def locked_material(user, data: dict, org_id, dept_id):
    """Material oder Anlage, an die die neue Aufgabe gehängt wird, gesperrt und mit Stand davor."""
    from materials import access as material_access
    from materials import services as material_services

    material_scope = material_access.scope_for(
        user,
        org_id,
        dept_id,
        write=True,
        kind="facility" if data.get("material_kind") == "facility" else "material",
    )
    material_id = serializers.IntegerField(min_value=1).run_validation(data["material"])
    material = get_object_or_404(
        material_access.items(material_scope).select_for_update(), pk=material_id
    )
    if material.condition == "retired":
        raise serializers.ValidationError(
            gettext("Ausgesondertes Material kann nicht neu zugeordnet werden.")
        )
    return material, material_services.snapshot(material)


def create(user, scope, values: dict, material=None, material_before=None) -> Todo:
    """Neue Aufgabe mit Freigaben und, wenn gewünscht, Verknüpfung zu Material."""
    shares = values.pop("shares", None)
    requested_mode = values.pop("per_unit", None)
    values.pop("local_note", None)
    values.pop("owner", None)
    if "event" in values:
        from .event_links import validate_event

        values["event"] = validate_event(user, scope, values["event"])
    if not values.get("title"):
        raise serializers.ValidationError({"title": gettext("Bitte einen Titel eingeben.")})
    if values.get("due_time") and not values.get("due_date"):
        raise serializers.ValidationError({"due_time": gettext("Eine Uhrzeit braucht ein Datum.")})
    for field in ("version", "status", "deleted", "following"):
        values.pop(field, None)
    todo = Todo.objects.create(
        organization=scope.org,
        department_id=scope.department_id,
        created_by=user,
        owner=user,
        **values,
    )
    if shares:
        from .distribution import reconcile, set_mode

        set_mode(todo, scope, requested_mode, shares)
        added = replace_shares(todo, user, scope, shares)
        todo.save()
        reconcile(todo, attachments=True)
        from .notify import schedule_shared

        schedule_shared(todo, added)
    log_change(todo, user, "create")
    if material is not None:
        from materials import services as material_services
        from materials.models import MaterialTodoLink

        MaterialTodoLink.objects.create(**material_services.scope_values(material), todo=todo)
        material_services.changed(material, user, material_before, "links")
    return todo


def complete_at_source(todo, user, values: dict, following: bool) -> Todo:
    """Status einer gemeinsamen Aufgabe: wird an der Quelle gesetzt, nichts sonst."""
    from .remote import complete_common

    if set(values) != {"status"} or following:
        raise serializers.ValidationError(
            gettext("Status bitte getrennt von anderen Änderungen speichern.")
        )
    todo = complete_common(todo, user, values["status"])
    ctx = active()
    if ctx:
        ctx.block(gettext("Diese Änderung kann hier nicht zurückgenommen werden."))
    log_change(todo, user, "update")
    return todo


def change(todo, user, scope, values: dict, following: bool) -> None:
    """Geprüfte Werte an der gesperrten Aufgabe übernehmen, mit allen Folgen.

    Folgen: Freigaben, Verantwortung, Papierkorb, Frist, Vorlage der Serie, Verteilung an
    Zieleinheiten und Benachrichtigung neu Beteiligter."""
    from .distribution import CENTRAL, reconcile, set_mode

    ownership_only = "owner" in values
    if ownership_only and set(values) != {"owner"}:
        raise serializers.ValidationError(
            gettext("Verantwortung bitte getrennt von anderen Änderungen übertragen.")
        )
    shares = values.pop("shares", None)
    requested_mode = values.pop("per_unit", None)
    if "event" in values:
        from .event_links import validate_event

        if not can_delete(todo, user, scope):
            raise PermissionDenied()
        values["event"] = validate_event(user, scope, values["event"])

    if todo.distributed and (set(values) & CENTRAL or requested_mode is not None):
        raise PermissionDenied(gettext("Diese Felder werden von der Quelle vorgegeben."))
    if not todo.distributed and "local_note" in values:
        raise serializers.ValidationError(gettext("Lokale Notizen gehören zu einer Zielkopie."))
    set_mode(todo, scope, requested_mode, shares)
    if todo.per_unit and "status" in values:
        raise serializers.ValidationError(gettext("Diese Aufgabe wird je Zieleinheit erledigt."))
    added = replace_shares(todo, user, scope, shares) if shares is not None else set()
    if "owner" in values:
        transfer_owner(todo, user, scope, values.pop("owner"))
    if "deleted" in values:
        if not can_delete(todo, user, scope):
            raise PermissionDenied()
        todo.deleted_at = timezone.now() if values.pop("deleted") else None
    if "status" in values and values["status"] != todo.status:
        todo.done_at = timezone.now() if values["status"] == "done" else None
        todo.done_by = user if values["status"] == "done" else None
    old_due = (todo.due_date, todo.due_time, todo.timezone)
    for key, value in values.items():
        setattr(todo, key, value)
    if todo.due_time and not todo.due_date:
        raise serializers.ValidationError({"due_time": gettext("Eine Uhrzeit braucht ein Datum.")})
    if old_due != (todo.due_date, todo.due_time, todo.timezone):
        todo.due_revision += 1
    if todo.series_id and not todo.due_date:
        raise serializers.ValidationError(
            gettext("Wiederholungen brauchen eine offene Aufgabe mit Frist.")
        )
    todo.version += 1
    if following and todo.series_id:
        from .series import require_series_edit, update_template

        require_series_edit(todo, user, scope)

        update_template(
            todo,
            reset_anchor="due_date" in values,
            fields=set(values),
            shares=shares is not None,
        )
    if ownership_only:
        # Nur die zuvor am gesperrten Datensatz geprüfte Verantwortungsübergabe.
        with rls_bypass():
            todo.save(update_fields=["owner", "version", "updated_at"])
    else:
        try:
            todo.save()
        except ModelValidationError as exc:
            raise serializers.ValidationError(exc.messages) from exc
    log_change(todo, user, "update")
    reconcile(todo, changed=set(values) & CENTRAL, attachments=shares is not None)
    from .notify import schedule_shared

    schedule_shared(todo, added)
