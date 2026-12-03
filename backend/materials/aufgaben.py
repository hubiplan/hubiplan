"""Aufgaben an Material und Anlagen (Anmeldung bei ``todos.bezuege``)."""

from __future__ import annotations

from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import serializers

from . import access as material_access
from . import services as material_services
from .models import MaterialTodoLink


def locked_material(user, data: dict, org_id, dept_id):
    """Material oder Anlage, an die die neue Aufgabe gehängt wird, gesperrt und mit Stand davor."""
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


def link_todo(todo, user, state) -> None:
    material, before = state
    MaterialTodoLink.objects.create(**material_services.scope_values(material), todo=todo)
    material_services.changed(material, user, before, "links")


def register() -> None:
    from todos import bezuege

    bezuege.register_link("material", locked_material, link_todo)
