from django.db import transaction
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from core.change_context import active
from core.tenancy import rls_bypass

from . import series_changes
from .access import can_delete, can_edit
from .attachments import Conflict
from .models import TodoSeries
from .series import lock_task, require_series_edit
from .series_data import SeriesInput, series_data
from .views import TodoScopeMixin


class SeriesView(TodoScopeMixin, APIView):
    @transaction.atomic
    def patch(self, request, pk, **kwargs):
        restoring = request.data.get("deleted") is False
        todo = lock_task(request.user, self.scope, pk, deleted=restoring)
        if todo.remote_mode == "common":
            raise PermissionDenied(gettext("Die Fortsetzung wird von der Quelle vorgegeben."))
        if not can_edit(todo, request.user, self.scope):
            raise PermissionDenied()
        require_series_edit(todo, request.user, self.scope)
        if todo.series_id:
            with rls_bypass():
                todo.series = TodoSeries.objects.get(pk=todo.series_id)
        serializer = SeriesInput(data=request.data)
        serializer.is_valid(raise_exception=True)
        values = serializer.validated_data
        if todo.distributed and set(values) - {"version", "active", "deleted"}:
            raise PermissionDenied(gettext("Diese Felder werden von der Quelle vorgegeben."))
        if todo.distributed and values.get("active") is True:
            raise PermissionDenied(gettext("Die Fortsetzung wird von der Quelle vorgegeben."))
        if values.pop("version") != todo.version:
            raise Conflict(gettext("Die Aufgabe wurde inzwischen geändert. Bitte neu laden."))
        ctx = active()
        if ctx:
            ctx.block(gettext("Serienregeln und Serien-Papierkorb werden an der Serie verwaltet."))
        if "deleted" in values:
            if not todo.series_id or not can_delete(todo, request.user, self.scope):
                raise PermissionDenied()
            deleted = values.pop("deleted")
            if values:
                raise serializers.ValidationError(
                    gettext("Bitte die Serie getrennt löschen oder wiederherstellen.")
                )
            series_changes.trash(todo, request.user, deleted)
            return Response({"series": series_data(todo)})
        if todo.series_id and set(values) == {"active"}:
            series_changes.set_active(todo, request.user, values["active"])
        else:
            series_changes.save_rule(todo, request.user, values)
        return Response({"series": series_data(todo), "version": todo.version})
