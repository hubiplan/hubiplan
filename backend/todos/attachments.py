"""Dateien folgen der Aufgabe, Verweise zusätzlich der Dokumentenberechtigung."""

from contextlib import contextmanager, nullcontext

from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import APIException

from documents.models import Document
from documents.services import Viewer


def documents_for(scope):
    if scope is None or "docs.view" not in scope.permissions:
        return Document.objects.none()
    viewer = Viewer(org=scope.org)
    if scope.department_id:
        from organizations.models import Department

        viewer.kind = "department"
        viewer.department = Department.objects.get(pk=scope.department_id)
    return Document.objects.filter(
        folder__in=viewer.all_folders(), deleted_at__isnull=True
    ).order_by("title", "pk")


def document_for(attachment, scope):
    if attachment.kind != "document" or not attachment.document_id:
        return None
    return documents_for(scope).filter(pk=attachment.document_id).first()


def data_for(attachment, scope):
    doc = document_for(attachment, scope)
    allowed = attachment.kind == "file" or doc is not None
    return {
        "id": attachment.pk,
        "kind": attachment.kind,
        "name": attachment.name
        if attachment.kind == "file"
        else (doc.title if doc else gettext("Dokument ohne Zugriff")),
        "size": attachment.size if attachment.kind == "file" else None,
        "content_type": attachment.content_type if attachment.kind == "file" else None,
        "document": doc.pk if doc else None,
        "available": allowed,
        "uploaded_at": attachment.uploaded_at,
        "deleted_at": attachment.deleted_at,
    }


class AttachmentInput(serializers.Serializer):
    following = serializers.BooleanField(required=False)
    version = serializers.IntegerField(min_value=1)
    document = serializers.IntegerField(min_value=1, required=False)
    deleted = serializers.BooleanField(required=False)


class Conflict(APIException):
    status_code = 409


@contextmanager
def attachment_rows(todo, scope):
    from core.tenancy import task_source

    from .distribution import current_source

    local = [(a, False, a.pk) for a in todo.attachments.order_by("pk")]
    source = current_source(todo) if scope is not None and todo.distributed else None
    with task_source(source.pk) if source else nullcontext():
        central = (
            {
                a.pk: a
                for a in source.attachments.filter(
                    pk__in=todo.central_attachment_ids, deleted_at__isnull=True
                )
            }
            if source
            else {}
        )
        yield local + [(central.get(pk), True, pk) for pk in todo.central_attachment_ids]


def row_data(attachment, central, pk, scope):
    if attachment is None:
        return {
            "id": pk,
            "central": True,
            "kind": "file",
            "name": gettext("Quellanhang nicht verfügbar"),
            "size": None,
            "content_type": None,
            "document": None,
            "available": False,
            "uploaded_at": None,
            "deleted_at": None,
        }
    return {**data_for(attachment, scope), "central": central}
