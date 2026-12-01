"""Mitgliedsarten."""

from __future__ import annotations

from django.db import transaction
from django.utils.translation import gettext
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from access.api_base import AuditMixin
from access.catalog import (
    BILLING_VIEW,
    MEMBERS_VIEW,
    SETTINGS_EDIT,
    SETTINGS_VIEW,
)
from access.reorder import reorder_response
from audit.log import record

from . import type_usage
from .models import (
    MemberType,
)
from .serializers import (
    MemberTypeSerializer,
)
from .views import (
    _ClubMixin,
)


class MemberTypeViewSet(_ClubMixin, AuditMixin, viewsets.ModelViewSet):
    """Mitgliedsarten des Vereins (lesen: Mitglieder lesen; ändern: Organisation)."""

    serializer_class = MemberTypeSerializer
    write_permission = SETTINGS_EDIT
    read_permission = (SETTINGS_VIEW, MEMBERS_VIEW, BILLING_VIEW)

    def get_queryset(self):
        return MemberType.objects.filter(organization=self.org)

    def get_create_kwargs(self) -> dict:
        return {"organization": self.org}

    @action(detail=False, methods=["post"])
    def reorder(self, request, *args, **kwargs):
        return reorder_response(
            request, self.org, MemberType.objects.filter(organization=self.org), "sort_order"
        )

    @action(detail=True, methods=["get"])
    def usage(self, request, org_id: int, pk: int):
        """Vorschau: wird die Art gelöscht oder archiviert, und warum?"""
        member_type = self.get_object()
        found = type_usage.usages(member_type)
        return Response(
            {
                "deletable": not found,
                "reasons": [u.text for u in found],
                "is_archived": member_type.is_archived,
            }
        )

    @transaction.atomic
    def destroy(self, request, *args, **kwargs):
        """Löschen, wenn unbenutzt; sonst 409 mit Grund (dann archivieren)."""
        member_type = self.get_object()
        found = type_usage.usages(member_type)
        if found:
            return Response(
                {
                    "detail": gettext(
                        "„{name}“ wird noch verwendet und kann nur archiviert werden."
                    ).format(name=member_type.name),
                    "reasons": [u.text for u in found],
                    "can_archive": not member_type.is_archived,
                },
                status=status.HTTP_409_CONFLICT,
            )
        self.perform_destroy(member_type)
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
        member_type = self.get_object()
        if member_type.is_archived != archived:
            member_type.is_archived = archived
            member_type.save(update_fields=["is_archived"])
            record(
                self.org,
                self.request.user,
                "update",
                member_type,
                {"archiviert": [not archived, archived]},
            )
        return Response(self.get_serializer(member_type).data)
