"""View für die Schnittstellenbeschreibung der Partner-API (Aufbau: ``openapi.py``)."""

from __future__ import annotations

from django.conf import settings
from django.http import Http404, JsonResponse
from drf_spectacular.utils import extend_schema
from rest_framework.permissions import AllowAny
from rest_framework.views import APIView

from .openapi import build


class OpenApiView(APIView):
    """Beschreibung der Schnittstelle als OpenAPI 3 (JSON), ohne Anmeldung."""

    authentication_classes: list = []
    permission_classes = [AllowAny]

    @extend_schema(exclude=True)
    def get(self, request):
        if not settings.PARTNER_API_ENABLED:
            raise Http404
        response = JsonResponse(build(), json_dumps_params={"ensure_ascii": False})
        response["Access-Control-Allow-Origin"] = "*"
        response["Cache-Control"] = "public, max-age=3600"
        return response
