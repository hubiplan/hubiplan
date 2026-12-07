"""Kontenrahmen wählen und Sachkonten aus den Vorschlägen übernehmen (finance/kontenrahmen.py)."""

from __future__ import annotations

from django.db import transaction
from django.utils.translation import gettext
from drf_spectacular.utils import extend_schema
from rest_framework import serializers
from rest_framework.response import Response
from rest_framework.views import APIView

from audit.log import record

from . import kontenrahmen
from .views import FinanceMixin


class ChartView(FinanceMixin, APIView):
    """GET ?skr=SKR42|SKR49: Vorschläge je Konto und Kategorie (ohne Angabe: der eingestellte
    Kontenrahmen). POST {chart, items: [{type, id, datev_account}]}: Kontenrahmen festhalten
    und die bestätigten Sachkonten eintragen."""

    def _chart(self, value) -> str:
        chart = str(value or "").upper().replace(" ", "")
        if chart not in kontenrahmen.CHARTS:
            raise serializers.ValidationError(
                {"chart": gettext("Bitte SKR 42 oder SKR 49 wählen.")}
            )
        return chart

    @extend_schema(responses=dict)
    def get(self, request, org_id: int):
        current = kontenrahmen.chart_of(self.org)
        wanted = request.query_params.get("skr") or current
        chart = self._chart(wanted) if wanted else ""
        return Response(
            {
                "chart": chart,
                "current": current,
                "charts": [{"value": k, "label": str(v)} for k, v in kontenrahmen.CHARTS.items()],
                "account_length": self.org.datev_account_length or 4,
                "rows": kontenrahmen.suggestions(self.org, chart) if chart else [],
            }
        )

    @extend_schema(request=dict, responses=dict)
    @transaction.atomic
    def post(self, request, org_id: int):
        chart = self._chart(request.data.get("chart"))
        try:
            changes = kontenrahmen.apply(self.org, chart, request.data.get("items"))
        except ValueError as exc:
            raise serializers.ValidationError({"items": str(exc)}) from exc
        if changes:
            record(self.org, request.user, "update", self.org, changes)
        return self.get(request, org_id)
