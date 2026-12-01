"""View für die Schnellzugriffe der Startseite (Fachlogik: ``home_actions.py``)."""

from __future__ import annotations

from django.utils.translation import gettext
from drf_spectacular.utils import extend_schema
from rest_framework import serializers
from rest_framework.response import Response
from rest_framework.views import APIView

from .home_actions import (
    MAX_SCOPES,
    HomeActionsSerializer,
    HomeActionsWriteSerializer,
    _clean_layout,
    _clean_list,
    _payload,
    chosen_keys,
    layout_of,
)


class HomeActionsView(APIView):
    """GET: Schnellaktionen und Anordnung der Startseite · PUT: Teile ersetzen.

    ``hidden`` ersetzt die Liste ganz; in ``chosen`` und ``layout`` ersetzt jeder genannte
    Bereich seinen Stand, ``null`` stellt dort wieder Vorschlag bzw. Standard her, nicht
    genannte Bereiche bleiben.
    """

    @extend_schema(responses=HomeActionsSerializer)
    def get(self, request):
        return Response(_payload(request.user))

    @extend_schema(request=HomeActionsWriteSerializer, responses=HomeActionsSerializer)
    def put(self, request):
        data = HomeActionsWriteSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        user = request.user
        fields = []
        if "hidden" in data.validated_data:
            user.home_actions_hidden = sorted(set(data.validated_data["hidden"])) or None
            fields.append("home_actions_hidden")
        if "chosen" in data.validated_data:
            chosen = chosen_keys(user)
            for scope, keys in data.validated_data["chosen"].items():
                if keys is None:
                    chosen.pop(scope, None)
                else:
                    chosen[scope] = _clean_list(keys)
            if len(chosen) > MAX_SCOPES:
                raise serializers.ValidationError({"chosen": gettext("Zu viele Arbeitsbereiche.")})
            user.home_actions = chosen or None
            fields.append("home_actions")
        if "layout" in data.validated_data:
            layout = layout_of(user)
            for scope, value in data.validated_data["layout"].items():
                if value is None:
                    layout.pop(scope, None)
                else:
                    layout[scope] = _clean_layout(value, layout.get(scope))
            if len(layout) > MAX_SCOPES:
                raise serializers.ValidationError({"layout": gettext("Zu viele Arbeitsbereiche.")})
            user.home_layout = layout or None
            fields.append("home_layout")
        if fields:
            user.save(update_fields=fields)
        return Response(_payload(user))
