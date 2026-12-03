from __future__ import annotations

from django.db import transaction
from django.utils.translation import gettext
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from access.api_base import AuditMixin, OrgScopedMixin
from access.catalog import MEMBERS_VIEW, SETTINGS_EDIT, SETTINGS_VIEW
from audit.log import diff, record, snapshot

from .definitions import definitions_for
from .models import FieldDefinition
from .serializers import FieldDefinitionSerializer


class FieldDefinitionViewSet(OrgScopedMixin, AuditMixin, viewsets.ModelViewSet):
    """Zusatzfelder des Vereins oder Dachverbands (verbandsweite werden mitgezeigt)."""

    serializer_class = FieldDefinitionSerializer
    read_permission = (SETTINGS_VIEW, MEMBERS_VIEW)
    write_permission = SETTINGS_EDIT
    allowed_org_types = ("club", "federation")

    def get_queryset(self):
        # Verbandsweite Felder sieht ein Verein nur; Nutzung zählt nur der Eigentümer.
        if self.request.method in ("GET", "HEAD", "OPTIONS") and self.action != "usage":
            return definitions_for(self.org)
        return FieldDefinition.objects.filter(organization=self.org)

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["org"] = getattr(self, "org", None)
        ctx["with_values"] = self.request.query_params.get("mit_werten") in ("1", "true", "ja")
        return ctx

    @transaction.atomic
    def update(self, request, *args, **kwargs):
        return super().update(request, *args, **kwargs)

    def get_create_kwargs(self) -> dict:
        return {"organization": self.org}

    def _usage(self, field: FieldDefinition) -> dict:
        count = field.values.count()
        return {
            "deletable": count == 0,
            "value_count": count,
            "is_archived": field.is_archived,
        }

    @action(detail=True, methods=["get"])
    def usage(self, request, org_id: int, pk: int):
        """Vorschau: wird das Feld gelöscht, oder hat es schon Werte?"""
        return Response(self._usage(self.get_object()))

    @transaction.atomic
    def destroy(self, request, *args, **kwargs):
        """Unbenutzt: löschen. Mit Werten: 409, außer ``?mit_werten=1`` (dann samt Werten)."""
        field = self.get_object()
        usage = self._usage(field)
        with_values = request.query_params.get("mit_werten") in ("1", "true", "ja")
        if usage["value_count"] and not with_values:
            return Response(
                {
                    "detail": gettext(
                        "„{label}“ ist bei {x} Personen ausgefüllt. Bitte archivieren oder "
                        "ausdrücklich samt Werten löschen."
                    ).format(label=field.label, x=usage["value_count"]),
                    **usage,
                    "can_archive": not field.is_archived,
                },
                status=status.HTTP_409_CONFLICT,
            )
        changes = diff(snapshot(field), {})
        if usage["value_count"]:
            changes["gelöschte Werte"] = [usage["value_count"], 0]
            field.values.all().delete()
        record(self.org, request.user, "delete", field, changes)
        field.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def archive(self, request, org_id: int, pk: int):
        return self._set_archived(True)

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def restore(self, request, org_id: int, pk: int):
        return self._set_archived(False)

    def _set_archived(self, archived: bool):
        field = self.get_object()
        if field.is_archived != archived:
            field.is_archived = archived
            field.save(update_fields=["is_archived"])
            record(
                self.org,
                self.request.user,
                "update",
                field,
                {"archiviert": [not archived, archived]},
            )
        return Response(self.get_serializer(field).data)
