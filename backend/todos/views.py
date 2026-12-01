"""Aufgaben im Browser und über dieselbe Fachlogik in der App."""

import datetime

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from core.tenancy import user_view

from . import changes
from .access import can_delete, can_edit, can_take_over, local_task, scope_for, visible
from .models import Todo, TodoPreference
from .serializers import TodoInput
from .sharing import eligible_users


def data_for(todo, user, scope):
    from music.custody_reminders import task_link

    from .event_links import event_data
    from .reminders import highlight
    from .remote import completion_allowed
    from .series_data import series_data
    from .sharing import participants

    return {
        "music_url": task_link(todo, scope),
        "remote_mode": todo.remote_mode,
        "event": event_data(todo, user, scope),
        "id": todo.pk,
        "organization": todo.organization_id,
        "department": todo.department_id,
        "series": series_data(todo),
        "distributed": todo.distributed,
        "per_unit": todo.per_unit,
        "local_note": todo.local_note if todo.distributed else "",
        "central_readonly": todo.distributed,
        "can_complete": can_edit(todo, user, scope)
        and not todo.per_unit
        and completion_allowed(todo),
        **highlight(todo, user),
        "title": todo.title,
        "description": todo.description,
        "due_date": todo.due_date,
        "due_time": todo.due_time,
        "timezone": todo.timezone,
        "status": todo.status,
        "done_at": todo.done_at,
        "done_by": todo.done_by_id,
        "created_by": todo.created_by_id,
        "owner": todo.owner_id,
        "shared": todo.shared,
        "version": todo.version,
        "created_at": todo.created_at,
        "updated_at": todo.updated_at,
        "deleted_at": todo.deleted_at,
        "can_edit": can_edit(todo, user, scope),
        "can_delete": can_delete(todo, user, scope),
        "can_take_over": can_take_over(todo, user, scope),
        "can_share": can_delete(todo, user, scope) and "todos.edit" in scope.permissions,
        "shares": list(
            todo.shares.order_by("pk").values(
                "user", "role", "target_org", "target_department", "level", "responsible"
            )
        )
        if todo.shared
        else [],
        "owners": [
            {"id": p["user"].pk, "name": p["user"].get_full_name() or p["user"].email}
            for p in participants(todo, scope).values()
            if p["edit"]
        ]
        if todo.shared and can_delete(todo, user, scope)
        else [],
    }


class TodoScopeMixin:
    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        self.scope = scope_for(request.user, kwargs.get("org_id"), kwargs.get("dept_id"))
        self.org = self.scope.org


class TodoListView(TodoScopeMixin, APIView):
    def get(self, request, **kwargs):
        qs = visible(request.user, self.scope, deleted=request.query_params.get("trash") == "1")
        from .remote import fresh_rows

        candidates = list(qs.order_by("-created_at"))
        items = [data_for(t, request.user, self.scope) for t in fresh_rows(candidates)]
        items.sort(
            key=lambda t: (
                not t["highlight"],
                t["due_date"] is None,
                t["due_date"] or timezone.localdate(),
                t["due_time"] or datetime.time.max,
            )
        )
        return Response({"items": items, "source_unavailable": len(items) < len(candidates)})

    @transaction.atomic
    def post(self, request, **kwargs):
        serializer = TodoInput(data=request.data)
        serializer.is_valid(raise_exception=True)
        material = material_before = None
        if request.data.get("material") is not None:
            material, material_before = changes.locked_material(
                request.user, request.data, kwargs.get("org_id"), kwargs.get("dept_id")
            )
        todo = changes.create(
            request.user, self.scope, serializer.validated_data, material, material_before
        )
        return Response(data_for(todo, request.user, self.scope), status=201)


class TodoDetailView(TodoScopeMixin, APIView):
    def get(self, request, pk, **kwargs):
        todo = get_object_or_404(visible(request.user, self.scope), pk=pk)
        from .remote import refresh_common

        return Response(data_for(refresh_common(todo), request.user, self.scope))

    @transaction.atomic
    def patch(self, request, pk, **kwargs):
        deleted = bool(request.data.get("deleted") is False)
        from .series import lock_task

        def allowed(todo):
            taking_over = request.data.get("owner") == request.user.pk and can_take_over(
                todo, request.user, self.scope
            )
            return can_edit(todo, request.user, self.scope) or taking_over

        todo = lock_task(request.user, self.scope, pk, deleted=deleted, allowed=allowed)
        from .remote import completion_allowed, refresh_common

        todo = refresh_common(todo)
        if not allowed(todo):
            raise PermissionDenied()
        serializer = TodoInput(data=request.data)
        serializer.is_valid(raise_exception=True)
        values = serializer.validated_data
        following = values.pop("following", False)
        if values.pop("version", None) != todo.version:
            return Response(
                {"detail": gettext("Die Aufgabe wurde inzwischen geändert. Bitte neu laden.")},
                status=409,
            )
        if "status" in values and not completion_allowed(todo):
            raise PermissionDenied()
        if todo.remote_mode == "common" and "status" in values:
            todo = changes.complete_at_source(todo, request.user, values, following)
            return Response(data_for(todo, request.user, self.scope))
        changes.change(todo, request.user, self.scope, values, following)
        response = Response(data_for(todo, request.user, self.scope))
        if not local_task(todo, self.scope):
            response["X-Change-Task"] = str(todo.pk)
        return response


class TodoChoicesView(TodoScopeMixin, APIView):
    def get(self, request, **kwargs):
        if "todos.edit" not in self.scope.permissions:
            raise PermissionDenied()
        from access.catalog import effective
        from access.models import Role
        from core.tenancy import tenant_context

        from .targets import allowed_scopes, key, label

        units = []
        memo: dict = {}  # Konten und Abteilungsrechte nur einmal je Anfrage (P-06)
        for target in allowed_scopes(self.scope).values():
            with tenant_context(target.org.pk):
                units.append(
                    {
                        "key": key(target),
                        "organization": target.org.pk,
                        "department": target.department_id,
                        "name": label(target),
                        "users": [
                            {"id": u.pk, "name": u.get_full_name() or u.email}
                            for u in eligible_users(target, memo)
                        ],
                        "roles": [
                            {
                                "id": r.pk,
                                "name": r.name,
                                "has_task_access": "todos.view" in effective(r.permissions),
                            }
                            for r in Role.all_objects.filter(
                                organization=target.org, department_id=target.department_id
                            )
                        ],
                    }
                )

        return Response(
            {
                "units": units,
                "users": [
                    {"id": u.pk, "name": u.get_full_name() or u.email}
                    for u in eligible_users(self.scope, memo)
                ],
                "roles": [
                    {
                        "id": r.pk,
                        "name": r.name,
                        "has_task_access": "todos.view" in effective(r.permissions),
                    }
                    for r in Role.all_objects.filter(
                        organization=self.org, department_id=self.scope.department_id
                    )
                ],
            }
        )


class OrphanTasksView(TodoScopeMixin, APIView):
    def get(self, request, **kwargs):
        from .ownership import candidates

        return Response({"items": [{"id": row.pk} for row in candidates(request.user, self.scope)]})


class TakeOverView(TodoScopeMixin, APIView):
    def post(self, request, pk, **kwargs):
        from .ownership import take_over

        return Response({"id": take_over(request.user, self.scope, pk)})


class PreferenceInput(serializers.ModelSerializer):
    class Meta:
        model = TodoPreference
        fields = [
            "share_mail",
            "share_push",
            "reminder_mail",
            "reminder_push",
            "push_title",
            "purge_done",
        ]


class TodoPreferencesView(APIView):
    def get(self, request):
        preferences, _ = TodoPreference.objects.get_or_create(user=request.user)
        return Response(PreferenceInput(preferences).data)

    def patch(self, request):
        preferences, _ = TodoPreference.objects.get_or_create(user=request.user)
        serializer = PreferenceInput(preferences, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class PersonalExportView(APIView):
    def get(self, request):
        from .exports import personal_export

        return personal_export(request.user, request.query_params.get("files") == "1")


class PersonalTaskDeleteView(APIView):
    @transaction.atomic
    def delete(self, request, pk):
        from changes.models import ChangeSet
        from changes.tracking import suppress
        from core.tenancy import rls_bypass, tenant_context

        from .models import TodoSeries

        with user_view(request.user.pk):
            metadata = get_object_or_404(
                Todo.objects.only("organization_id", "series_id"),
                pk=pk,
                created_by=request.user,
                shared=False,
            )
        # Kontoeigene private Daten bleiben nach Rollenverlust löschbar. Nach der
        # Lesefreigabe werden ausschließlich diese Nummern gesperrt und erneut geprüft.
        with tenant_context(metadata.organization_id, request.user.pk), suppress(), rls_bypass():
            if metadata.series_id:
                TodoSeries.objects.select_for_update().values("pk").get(pk=metadata.series_id)
            todo = get_object_or_404(
                Todo.objects.select_for_update(), pk=pk, created_by=request.user, shared=False
            )
            if todo.series_id != metadata.series_id:
                from .attachments import Conflict

                raise Conflict(gettext("Die Aufgabe wurde inzwischen geändert. Bitte neu laden."))
            ChangeSet.objects.filter(
                records__model="todos.todo", records__object_id=str(todo.pk)
            ).delete()
            series_id = todo.series_id
            todo.delete()
            if series_id:
                TodoSeries.objects.filter(
                    pk=series_id, owner=request.user, occurrences__isnull=True
                ).delete()
        return Response(status=204)
