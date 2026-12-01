"""Eingabeformen für Aufgaben; auch die Weitergabe an andere Einheiten prüft damit."""

from __future__ import annotations

from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

from django.utils.translation import gettext
from rest_framework import serializers


class ShareInput(serializers.Serializer):
    target_org = serializers.IntegerField(required=False, min_value=1)
    target_department = serializers.IntegerField(required=False, allow_null=True, min_value=1)
    user = serializers.IntegerField(required=False, min_value=1)
    role = serializers.IntegerField(required=False, min_value=1)
    level = serializers.ChoiceField(choices=["view", "edit"], default="view")
    responsible = serializers.BooleanField(default=False)


class TodoInput(serializers.Serializer):
    event = serializers.IntegerField(required=False, allow_null=True, min_value=1)
    per_unit = serializers.BooleanField(required=False)
    local_note = serializers.CharField(required=False, allow_blank=True, max_length=50000)
    following = serializers.BooleanField(required=False)
    shares = ShareInput(many=True, required=False)
    owner = serializers.IntegerField(required=False, min_value=1)
    title = serializers.CharField(max_length=200, required=False)
    description = serializers.CharField(allow_blank=True, required=False, max_length=50000)
    due_date = serializers.DateField(allow_null=True, required=False)
    due_time = serializers.TimeField(allow_null=True, required=False)
    timezone = serializers.CharField(required=False, max_length=64)
    version = serializers.IntegerField(required=False, min_value=1)
    status = serializers.ChoiceField(choices=["open", "done"], required=False)
    deleted = serializers.BooleanField(required=False)

    def validate_timezone(self, value):
        try:
            ZoneInfo(value)
        except (ZoneInfoNotFoundError, ValueError) as exc:
            raise serializers.ValidationError(gettext("Ungültige Zeitzone.")) from exc
        return value
