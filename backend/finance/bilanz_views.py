"""API Bilanz und Abschlussposten (finance/balance_sheet.py).

GET  /api/orgs/<org_id>/finance/balance-sheet/?jahr=  Bilanz und GuV zum Ende des Jahres
     /api/orgs/<org_id>/finance/year-end-items/       Rückstellungen und Abgrenzungen
Lesen mit finance.view, Ändern mit finance.edit; abgeschlossene Jahre bleiben unverändert."""

from __future__ import annotations

from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext
from drf_spectacular.utils import extend_schema
from rest_framework import serializers, viewsets
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import AuditMixin

from . import balance_sheet, services
from .bank_views import _drf
from .models import YearEndItem
from .views import FinanceMixin


def _year(request, org) -> int:
    raw = request.query_params.get("jahr", "")
    if raw.isdigit() and 1990 <= int(raw) <= 2100:
        return int(raw)
    return org.fiscal_year_of(timezone.localdate())


class BalanceSheetView(FinanceMixin, APIView):
    """Bilanz (Aktiva/Passiva) und Gewinn- und Verlustrechnung zum Ende eines Geschäftsjahres."""

    @extend_schema(responses=dict)
    def get(self, request, org_id: int):
        return Response(services._money(balance_sheet.report(self.org, _year(request, self.org))))


class YearEndItemSerializer(serializers.ModelSerializer):
    kind_label = serializers.CharField(source="get_kind_display", read_only=True)

    class Meta:
        model = YearEndItem
        fields = ["id", "year", "kind", "kind_label", "text", "amount", "tax_area"]
        read_only_fields = ["id", "kind_label"]

    def validate_amount(self, value):
        if value is None or value <= 0:
            raise serializers.ValidationError(gettext("Der Betrag muss größer als 0 sein."))
        return value

    def validate_year(self, value):
        if not 1990 <= value <= 2100:
            raise serializers.ValidationError(gettext("Ungültiges Geschäftsjahr."))
        return value


class YearEndItemViewSet(FinanceMixin, AuditMixin, viewsets.ModelViewSet):
    serializer_class = YearEndItemSerializer
    pagination_class = None
    http_method_names = ["get", "post", "patch", "delete"]

    def get_queryset(self):
        qs = YearEndItem.objects.filter(organization=self.org)
        raw = self.request.query_params.get("jahr", "")
        if raw.isdigit():
            qs = qs.filter(year=int(raw))
        return qs

    def get_create_kwargs(self) -> dict:
        return {"organization": self.org}

    def _check_open(self, *years: int) -> None:
        try:
            for year in sorted(set(years)):
                services.ensure_open(self.org, year=year)
        except DjangoValidationError as exc:
            raise _drf(exc) from exc

    @transaction.atomic
    def perform_create(self, serializer):
        self._check_open(serializer.validated_data["year"])
        super().perform_create(serializer)

    @transaction.atomic
    def perform_update(self, serializer):
        years = [serializer.instance.year, serializer.validated_data.get("year", 0)]
        self._check_open(*[y for y in years if y])
        super().perform_update(serializer)

    @transaction.atomic
    def perform_destroy(self, instance):
        self._check_open(instance.year)
        super().perform_destroy(instance)
