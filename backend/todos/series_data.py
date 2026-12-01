"""Aufgabenserien: Eingabeform und Darstellung für Antworten und Exporte."""

from __future__ import annotations

from django.utils.translation import gettext
from rest_framework import serializers

from core.tenancy import rls_bypass

from .models import TodoSeries


class SeriesInput(serializers.Serializer):
    version = serializers.IntegerField(min_value=1)
    repeat = serializers.ChoiceField(
        choices=["daily", "weekly", "monthly", "yearly"], required=False
    )
    interval = serializers.IntegerField(min_value=1, max_value=365, required=False)
    basis = serializers.ChoiceField(choices=["due", "done"], required=False)
    last_day = serializers.BooleanField(required=False)
    ends_on = serializers.DateField(allow_null=True, required=False)
    count = serializers.IntegerField(min_value=1, max_value=10000, allow_null=True, required=False)
    active = serializers.BooleanField(required=False)
    deleted = serializers.BooleanField(required=False)

    def validate(self, attrs):
        if attrs.get("ends_on") and attrs.get("count"):
            raise serializers.ValidationError(
                gettext("Bitte entweder Enddatum oder Anzahl wählen.")
            )
        return attrs


def series_data(todo):
    if not todo.series_id:
        return None
    with rls_bypass():
        series = (
            TodoSeries.objects.filter(pk=todo.series_id)
            .values(
                "id",
                "version",
                "active",
                "repeat",
                "interval",
                "basis",
                "last_day",
                "ends_on",
                "count",
                "deleted_at",
            )
            .get()
        )
    return {
        **series,
        "sequence_no": todo.sequence_no,
    }
