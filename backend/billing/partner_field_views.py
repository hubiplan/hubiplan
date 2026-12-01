"""Views für eigene Felder der Partner (Fachlogik: ``partner_fields.py``)."""

from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.response import Response
from rest_framework.views import APIView

from audit.log import record
from customfields.views import FieldDefinitionViewSet

from .models import BusinessPartner, PartnerField, PartnerFieldValue
from .partner_fields import PartnerFieldSerializer, active_fields, save_values
from .partners import PartnerAccess


class PartnerFieldViewSet(PartnerAccess, FieldDefinitionViewSet):
    serializer_class = PartnerFieldSerializer
    read_permission = PartnerAccess.read_permission
    write_permission = PartnerAccess.write_permission
    allowed_org_types = PartnerAccess.allowed_org_types

    def get_queryset(self):
        return PartnerField.objects.filter(organization=self.org).select_related("organization")


class PartnerFieldsView(PartnerAccess, APIView):
    """Abschnitt „Zusatzfelder“ in der Akte eines Geschäftspartners."""

    def partner(self) -> BusinessPartner:
        return get_object_or_404(BusinessPartner, organization=self.org, pk=self.kwargs["pk"])

    def payload(self, partner: BusinessPartner) -> list[dict]:
        definitions = active_fields(self.org)
        values = {
            v.definition_id: v.value for v in PartnerFieldValue.objects.filter(partner=partner)
        }
        ctx = {"org": self.org}
        return [
            {
                "definition": PartnerFieldSerializer(d, context=ctx).data,
                "value": values.get(d.pk, [] if d.repeatable else None),
            }
            for d in definitions
        ]

    def get(self, request, org_id: int, pk: int):
        return Response(self.payload(self.partner()))

    @transaction.atomic
    def put(self, request, org_id: int, pk: int):
        partner = self.partner()
        incoming = request.data.get("values", {})
        if not isinstance(incoming, dict):
            raise serializers.ValidationError({"values": gettext("Ungültige Daten.")})
        definitions = {str(d.pk): d for d in active_fields(self.org)}
        errors, changes = save_values(self.org, partner, incoming, definitions)
        if errors:
            raise serializers.ValidationError(errors)
        if changes:
            record(self.org, request.user, "update", partner, changes)
        return Response(self.payload(partner))
