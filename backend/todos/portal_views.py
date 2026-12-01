"""Views für Aufgaben im Mitgliederbereich (Fachlogik: ``portal.py``)."""

from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from changes.tracking import active
from core.tenancy import rls_bypass

from .access import can_delete, visible
from .attachment_views import AttachmentDetailView
from .attachments import Conflict
from .models import Todo, TodoPortalGrant, TodoPortalPublication
from .portal import (
    MemberChange,
    PortalTaskMixin,
    PublishInput,
    choices,
    may_complete,
    member_notice,
    portal_data,
    portal_scope,
    portal_visible,
)
from .views import TodoScopeMixin


class PortalTaskListView(PortalTaskMixin, APIView):
    def get(self, request, **kwargs):
        from .remote import fresh_rows

        return Response(
            {
                "items": [
                    portal_data(t, self.access, self.scope)
                    for t in fresh_rows(
                        portal_visible(request.user, self.scope).order_by("due_date", "pk")
                    )
                ]
            }
        )


class PortalTaskDetailView(PortalTaskMixin, APIView):
    def get(self, request, pk, **kwargs):
        from .remote import refresh_common

        return Response(
            portal_data(refresh_common(self.task(request, pk)), self.access, self.scope)
        )

    @transaction.atomic
    def patch(self, request, pk, **kwargs):
        values = MemberChange(data=request.data)
        values.is_valid(raise_exception=True)
        values = values.validated_data
        todo = self.task(request, pk, write=True)
        with rls_bypass():
            pub = TodoPortalPublication.objects.select_for_update().get(todo=todo, active=True)
        if values["version"] != todo.version:
            raise Conflict(gettext("Die Aufgabe wurde inzwischen geändert. Bitte neu laden."))
        action = values.get("action")
        if action:
            if pub.mode != "offer" or todo.status != "open":
                raise PermissionDenied()
            if action == "claim" and pub.claimed_by_id not in (None, self.access.pk):
                raise Conflict(gettext("Diese Aufgabe wurde bereits übernommen."))
            if action == "release" and pub.claimed_by_id != self.access.pk:
                raise PermissionDenied()
            # Nur die gesperrte und oben berechtigte Zuordnungszeile. Kein Inhaltszugriff.
            with rls_bypass():
                pub.claimed_by = self.access if action == "claim" else None
                pub.save(update_fields=["claimed_by"])
                Todo.objects.filter(pk=todo.pk).update(version=todo.version + 1)
            todo.refresh_from_db()
        else:
            if not may_complete(todo, self.access):
                raise PermissionDenied()
            if todo.remote_mode == "common":
                from .remote import complete_common

                todo = complete_common(todo, request.user, values["status"])
                from .sharing import log_change

                log_change(todo, request.user, "update")
                return Response(portal_data(todo, self.access, self.scope))
            todo.status = values["status"]
            todo.done_at = timezone.now() if todo.status == "done" else None
            todo.done_by = request.user if todo.status == "done" else None
            todo.version += 1
            from django.core.exceptions import ValidationError

            try:
                todo.save(update_fields=["status", "done_at", "done_by", "version", "updated_at"])
            except ValidationError as exc:
                raise Conflict(exc.messages) from exc
        ctx = active()
        if ctx:
            ctx.block(gettext("Diese Änderung kann hier nicht zurückgenommen werden."))
        from .sharing import log_change

        log_change(todo, request.user, "update")
        return Response(portal_data(todo, self.access, self.scope))


class PortalTaskFileView(PortalTaskMixin, AttachmentDetailView):
    http_method_names = ["get", "head", "options"]

    def initial(self, request, *args, **kwargs):
        # AttachmentDetailView setzt sonst einen Verwaltungskontext.
        APIView.initial(self, request, *args, **kwargs)
        self.access, self.scope = portal_scope(request.user, kwargs["access_id"])


class PortalRemoteFileView(PortalTaskMixin, APIView):
    def get(self, request, pk, att_id, **kwargs):
        from .remote import remote_file

        todo = self.task(request, pk)
        if not todo.remote_origin_id:
            raise PermissionDenied()
        return remote_file(todo, att_id)


class PublicationView(TodoScopeMixin, APIView):
    def task(self, request, pk):
        todo = get_object_or_404(visible(request.user, self.scope), pk=pk)
        if (
            not can_delete(todo, request.user, self.scope)
            or "todos.edit" not in self.scope.permissions
        ):
            raise PermissionDenied()
        return todo

    def get(self, request, pk, **kwargs):
        todo = self.task(request, pk)
        pub = TodoPortalPublication.objects.filter(todo=todo).first()
        return Response(
            {
                "choices": choices(self.scope),
                "enabled": self.org.member_portal_enabled and self.org.type == "club",
                "active": bool(pub and pub.active),
                "mode": pub.mode if pub else "assigned",
                "following": bool(pub and pub.following),
                "recipients": list(pub.grants.values("access_id", "can_complete")) if pub else [],
                "claimed_by": pub.claimed_by_id if pub else None,
                "version": todo.version,
            }
        )

    @transaction.atomic
    def put(self, request, pk, **kwargs):
        from .series import lock_task
        from .sharing import log_change

        self.task(request, pk)
        todo = lock_task(request.user, self.scope, pk)
        values = PublishInput(data=request.data)
        values.is_valid(raise_exception=True)
        data = values.validated_data
        if data["version"] != todo.version:
            raise Conflict(gettext("Die Aufgabe wurde inzwischen geändert. Bitte neu laden."))
        if todo.per_unit or (data["following"] and not todo.series_id):
            raise PermissionDenied()
        allowed = {r["id"] for r in choices(self.scope)}
        recipients = []
        for row in data["recipients"]:
            aid = row.get("access_id")
            if (
                type(aid) is not int
                or aid not in allowed
                or type(row.get("can_complete", True)) is not bool
            ):
                raise serializers.ValidationError(
                    gettext("Dieser Empfänger hat keinen passenden Zugang.")
                )
            if aid in {r["access_id"] for r in recipients}:
                raise serializers.ValidationError(
                    gettext("Dieser Empfänger ist bereits ausgewählt.")
                )
            recipients.append({"access_id": aid, "can_complete": row.get("can_complete", True)})
        if data["active"] and not self.org.member_portal_enabled:
            raise PermissionDenied()
        pub, _ = TodoPortalPublication.objects.update_or_create(
            todo=todo,
            defaults={
                "organization": self.org,
                "active": data["active"],
                "mode": data["mode"],
                "following": data["following"],
            },
        )
        previous = set(pub.grants.values_list("access_id", flat=True))
        pub.grants.all().delete()
        TodoPortalGrant.objects.bulk_create(
            [TodoPortalGrant(organization=self.org, publication=pub, **r) for r in recipients]
        )
        if pub.mode != "offer" and pub.claimed_by_id:
            pub.claimed_by = None
            pub.save(update_fields=["claimed_by"])
        if pub.active:
            todo.shared = True
        todo.version += 1
        todo.save(update_fields=["shared", "version", "updated_at"])
        ctx = active()
        if ctx:
            ctx.block(gettext("Freigaben lassen sich nicht rückgängig machen."))
        log_change(todo, request.user, "update")
        from .reminders import sync

        sync(todo)
        if pub.active and pub.mode == "assigned":
            for aid in {r["access_id"] for r in recipients} - previous:
                transaction.on_commit(lambda aid=aid: member_notice(todo.pk, aid))
        return self.get(request, pk, **kwargs)
