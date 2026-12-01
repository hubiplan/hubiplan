"""Anhänge an Terminen."""

from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import serializers, status
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import has_needed
from access.catalog import DOCS_VIEW

from . import (
    attachments,
)
from .data import (
    event_data,
)
from .models import (
    MAX_ATTACHMENT_BYTES,
    MAX_ATTACHMENTS,
    Event,
    EventAttachment,
)
from .views import (
    DeptCalendarMixin,
    OrgCalendarMixin,
    PortalCalendarMixin,
)

ATTACHMENT_TYPES = {
    "application/pdf": b"%PDF-",
    "image/jpeg": b"\xff\xd8\xff",
    "image/png": b"\x89PNG",
}


def _sniff(upload) -> str:
    head = upload.read(8)
    upload.seek(0)
    for ctype, magic in ATTACHMENT_TYPES.items():
        if head.startswith(magic):
            return ctype
    raise serializers.ValidationError(
        {"file": gettext("Bitte eine PDF-, JPEG- oder PNG-Datei hochladen.")}
    )


def _safe_name(name: str) -> str:
    name = name.rsplit("/", 1)[-1].rsplit("\\", 1)[-1]
    keep = "".join(c if c.isalnum() or c in ".-_" else "_" for c in name)
    return keep[-80:] or "anhang"


class _AttachmentList(APIView):
    # Eingehende Dateien: bei ausgefallenem Scanner in Quarantäne statt abgelehnt
    virus_quarantine = True

    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def document_viewer(self):
        """Sicht auf die Ablage dieser Einheit, ``None`` ohne Leserecht."""
        return None

    def linkable(self):
        from documents.models import Document

        viewer = self.document_viewer()
        if viewer is None:
            return Document.objects.none()
        return (
            Document.objects.filter(folder__in=viewer.all_folders(), deleted_at__isnull=True)
            .filter(versions__isnull=False)
            .distinct()
            .select_related("folder", "folder__department")
            .order_by("title", "pk")
        )

    def get(self, request, pk: int, **kwargs):
        """Dokumente der Ablage, die sich an diesen Termin hängen lassen."""
        event = self.own_event(pk)
        linked = set(event.attachments.exclude(document=None).values_list("document_id", flat=True))
        return Response(
            {
                "documents": [
                    {
                        "id": d.pk,
                        "title": d.title,
                        "folder": (
                            f"{d.folder.name} ({d.folder.department.name})"
                            if d.folder.department_id
                            else d.folder.name
                        ),
                        "folder_visibility": d.folder.get_visibility_display(),
                        "narrower": attachments.narrower(d.folder, event.visibility),
                    }
                    for d in self.linkable()
                    if d.pk not in linked
                ]
            }
        )

    def link(self, request, event: Event, raw) -> Response:
        try:
            doc_id = int(raw)
        except (TypeError, ValueError):
            doc_id = 0
        doc = self.linkable().filter(pk=doc_id).first()
        if doc is None:
            raise serializers.ValidationError(
                {"document": gettext("Dieses Dokument kannst du hier nicht verknüpfen.")}
            )
        if event.attachments.filter(document=doc).exists():
            raise serializers.ValidationError(
                {"document": gettext("Das Dokument hängt schon an diesem Termin.")}
            )
        att = EventAttachment(
            event=event,
            organization=event.organization,
            kind=EventAttachment.Kind.DOCUMENT,
            document=doc,
            name=doc.title[:200],
            uploaded_by=request.user,
        )
        att.save()
        self.audit("update", event, {"Dokument verknüpft": [None, doc.title]})
        event = self.visible_event(event.pk)
        return Response(event_data(event, self.viewer, self.base_url), status=201)

    @transaction.atomic
    def post(self, request, pk: int, **kwargs):
        event = self.own_event(pk)
        if event.attachments.count() >= MAX_ATTACHMENTS:
            raise serializers.ValidationError(
                {
                    "file": gettext("Höchstens {MAX_ATTACHMENTS} Anhänge je Termin.").format(
                        MAX_ATTACHMENTS=MAX_ATTACHMENTS
                    )
                }
            )
        if request.data.get("document") not in (None, ""):
            return self.link(request, event, request.data.get("document"))
        upload = request.FILES.get("file")
        if upload is None:
            raise serializers.ValidationError({"file": gettext("Bitte eine Datei wählen.")})
        if upload.size > MAX_ATTACHMENT_BYTES:
            raise serializers.ValidationError({"file": gettext("Die Datei ist größer als 15 MB.")})
        ctype = _sniff(upload)
        att = EventAttachment(
            event=event,
            organization=event.organization,
            name=upload.name.rsplit("/", 1)[-1].rsplit("\\", 1)[-1][:200],
            content_type=ctype,
            size=upload.size,
            uploaded_by=request.user,
        )
        att.file.save(_safe_name(upload.name), upload, save=False)
        att.save()
        self.audit("create", event, {"Anhang": [None, att.name]})
        event = self.visible_event(event.pk)
        return Response(event_data(event, self.viewer, self.base_url), status=201)


class _Attachment(APIView):
    def get(self, request, pk: int, att_id: int, **kwargs):
        event = self.visible_event(pk)
        att = get_object_or_404(EventAttachment, event=event, pk=att_id)
        # Verknüpfte Dokumente können sich ändern (neue Fassung): kürzer zwischenspeichern
        cache = (
            "private, max-age=3600"
            if att.kind == EventAttachment.Kind.FILE
            else "private, max-age=300"
        )
        return attachments.response(request, att, cache)

    @transaction.atomic
    def patch(self, request, pk: int, att_id: int, **kwargs):
        """Anhang auf der Webseite zeigen (nur bei öffentlichen Terminen wirksam)."""
        event = self.own_event(pk)
        att = get_object_or_404(EventAttachment, event=event, pk=att_id)
        value = request.data.get("on_website")
        if not isinstance(value, bool):
            raise serializers.ValidationError(
                {"on_website": gettext("Bitte ja oder nein angeben.")}
            )
        if value and event.visibility != Event.Visibility.PUBLIC:
            raise serializers.ValidationError(
                {
                    "on_website": gettext(
                        "Auf der Webseite erscheinen nur Anhänge öffentlicher Termine."
                    )
                }
            )
        if att.on_website != value:
            att.on_website = value
            att.save(update_fields=["on_website"])
            label = attachments.display_name(att)
            self.audit(
                "update",
                event,
                {"Anhang auf der Webseite": [None, label] if value else [label, None]},
            )
        event = self.visible_event(event.pk)
        return Response(event_data(event, self.viewer, self.base_url))

    @transaction.atomic
    def delete(self, request, pk: int, att_id: int, **kwargs):
        event = self.own_event(pk)
        att = get_object_or_404(EventAttachment, event=event, pk=att_id)
        if att.kind == EventAttachment.Kind.DOCUMENT:
            self.audit("update", event, {"Dokument verknüpft": [att.name, None]})
        else:
            self.audit("update", event, {"Anhang": [att.name, None]})
        att.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class OrgAttachmentListView(OrgCalendarMixin, _AttachmentList):
    def document_viewer(self):
        from documents.services import org_viewer

        if not has_needed(self.org_permissions, DOCS_VIEW):
            return None
        return org_viewer(self.org, self.org_permissions)


class OrgAttachmentView(OrgCalendarMixin, _Attachment):
    pass


class DeptAttachmentListView(DeptCalendarMixin, _AttachmentList):
    def document_viewer(self):
        from documents.services import department_viewer

        if not has_needed(self.ctx.permissions, DOCS_VIEW):
            return None
        return department_viewer(self.ctx)


class DeptAttachmentView(DeptCalendarMixin, _Attachment):
    pass


class PortalAttachmentView(PortalCalendarMixin, _Attachment):
    http_method_names = ["get", "head", "options"]
