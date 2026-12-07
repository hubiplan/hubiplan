"""API Zuschüsse: /api/orgs/<org_id>/finance/grants/ (Lückenliste 06.12.2026, Nr. 8).

Lesen mit finance.view, Ändern mit finance.edit; nur mit eingeschaltetem Modul „Zuschüsse“."""

from __future__ import annotations

from django.db import transaction
from django.utils.translation import gettext
from drf_spectacular.utils import extend_schema
from rest_framework import serializers, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import NotFound
from rest_framework.response import Response

from access.api_base import AuditMixin

from . import grants
from .models import Grant
from .services import _money
from .views import FinanceMixin, _file_response


class GrantSerializer(serializers.ModelSerializer):
    class Meta:
        model = Grant
        fields = [
            "id",
            "name",
            "funder",
            "file_number",
            "purpose",
            "status",
            "amount_requested",
            "amount_granted",
            "own_share",
            "apply_until",
            "applied_on",
            "decided_on",
            "period_from",
            "period_until",
            "proof_due",
            "proof_sent_on",
            "note",
        ]
        read_only_fields = ["id"]

    def validate(self, attrs):
        grants.clean(attrs, self.instance)
        return attrs

    def to_representation(self, instance):
        return _money(grants.data(instance))


class GrantViewSet(FinanceMixin, AuditMixin, viewsets.ModelViewSet):
    serializer_class = GrantSerializer
    pagination_class = None
    http_method_names = ["get", "post", "patch", "delete"]

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not grants.enabled(self.org):
            raise NotFound(gettext("Zuschüsse sind nicht eingeschaltet."))

    def get_queryset(self):
        return Grant.objects.filter(organization=self.org)

    def get_create_kwargs(self) -> dict:
        return {"organization": self.org}

    def list(self, request, *args, **kwargs):
        return Response(_money(grants.overview(self.org)))

    @transaction.atomic
    def perform_destroy(self, instance):
        grants.check_deletable(instance)
        super().perform_destroy(instance)

    @extend_schema(responses=dict)
    @action(detail=True, methods=["get"])
    def bookings(self, request, org_id: int, pk: int):
        """Auszahlungen und Ausgaben dieses Zuschusses."""
        grant = self.get_object()
        rows = [
            {
                "id": b.pk,
                "display_number": b.display_number,
                "year": b.year,
                "date": b.date,
                "kind": b.kind,
                "kind_label": b.get_kind_display(),
                "text": b.text,
                "counterparty": b.counterparty,
                "category_name": b.category_label,
                "account_name": b.account.name,
                "reference": b.reference,
                "amount": b.amount,
            }
            for b in grants.bookings(grant)
        ]
        return Response(_money(rows))

    @extend_schema(responses=bytes)
    @action(detail=True, methods=["get"])
    def proof(self, request, org_id: int, pk: int):
        """Zahlenmäßiger Verwendungsnachweis als Excel-Datei."""
        grant = self.get_object()
        return _file_response(
            grants.proof_xlsx(grant), f"Verwendungsnachweis-{grant.name}", "xlsx", True
        )
