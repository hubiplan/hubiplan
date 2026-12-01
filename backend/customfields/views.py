from __future__ import annotations

from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import serializers, status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import NotFound
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import AuditMixin, OrgScopedMixin
from access.catalog import MEMBERS_EDIT, MEMBERS_VIEW, SETTINGS_EDIT, SETTINGS_VIEW
from audit.log import diff, record, snapshot
from members.models import Membership

from .definitions import definitions_for
from .models import FieldDefinition, FieldValue, clean_value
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


class MemberFieldsView(OrgScopedMixin, APIView):
    """Reiter „Zusatzfelder“ der Mitgliedsakte."""

    read_permission = MEMBERS_VIEW
    write_permission = MEMBERS_EDIT
    # Auch eigene Mitglieder eines Dachverbands (Audit 31.10. M31-02)
    allowed_org_types = ("club", "federation")

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not self.org.keeps_members:
            raise NotFound()

    def membership(self) -> Membership:
        return get_object_or_404(
            Membership.objects.select_related("person"), organization=self.org, pk=self.kwargs["pk"]
        )

    def payload(self, membership: Membership) -> list[dict]:
        definitions = [d for d in definitions_for(self.org) if not d.is_archived]
        values = {
            v.definition_id: v.value
            for v in FieldValue.objects.filter(person=membership.person, definition__in=definitions)
        }
        ctx = {"org": self.org}
        return [
            {
                "definition": FieldDefinitionSerializer(d, context=ctx).data,
                "value": values.get(d.pk, [] if d.repeatable else None),
            }
            for d in definitions
        ]

    def get(self, request, org_id: int, pk: int):
        return Response(self.payload(self.membership()))

    @transaction.atomic
    def put(self, request, org_id: int, pk: int):
        membership = self.membership()
        incoming = request.data.get("values", {})
        if not isinstance(incoming, dict):
            raise serializers.ValidationError({"values": gettext("Ungültige Daten.")})
        definitions = {str(d.pk): d for d in definitions_for(self.org) if not d.is_archived}
        errors = {}
        changes = {}
        for def_id, raw in incoming.items():
            definition = definitions.get(str(def_id))
            if definition is None:
                errors[def_id] = gettext("Unbekanntes Feld.")
                continue
            try:
                value = clean_value(definition, raw)
            except DjangoValidationError as exc:
                errors[def_id] = " ".join(exc.messages)
                continue
            current = FieldValue.objects.filter(
                definition=definition, person=membership.person
            ).first()
            old = current.value if current else None
            if value in (None, []) and current:
                current.delete()
            elif value not in (None, []):
                FieldValue.objects.update_or_create(
                    definition=definition,
                    person=membership.person,
                    defaults={"value": value, "organization": definition.organization},
                )
            if old != value and not (old is None and value in (None, [])):
                changes[definition.label] = [old, value]
        if errors:
            raise serializers.ValidationError(errors)
        if changes:
            record(self.org, request.user, "update", membership, changes, person=membership.person)
        return Response(self.payload(membership))
