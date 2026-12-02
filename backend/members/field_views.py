"""Reiter „Zusatzfelder“ der Mitgliedsakte."""

from __future__ import annotations

from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import NotFound
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import OrgScopedMixin
from access.catalog import MEMBERS_EDIT, MEMBERS_VIEW
from audit.log import record
from customfields.definitions import definitions_for
from customfields.models import FieldValue, clean_value
from customfields.serializers import FieldDefinitionSerializer

from .models import Membership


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
