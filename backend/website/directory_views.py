"""Öffentliche Vereinssuche: ``GET /api/public/vereine/?q=&ort=`` (ohne Anmeldung)."""

from __future__ import annotations

from drf_spectacular.utils import OpenApiParameter, extend_schema
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from core.ratelimit import TooMany, client_ip, too_many

from . import directory

# Abrufe je Adresse: höchstens so viele in diesem Zeitraum (Sekunden)
RATE = (60, 60)


class PublicDirectoryView(APIView):
    """Eingetragene Vereine dieser Instanz; offen lesbar, auch für fremde Seiten."""

    permission_classes = [AllowAny]
    authentication_classes: list = []

    @extend_schema(
        parameters=[
            OpenApiParameter("q", str, description="Suchwort (Name, Text, Angebote, Ort)"),
            OpenApiParameter("ort", str, description="Postleitzahl (Anfang) oder Ort"),
        ],
        responses={200: dict},
    )
    def get(self, request):
        limit = f"vereinssuche:{client_ip(request)}"
        if too_many(limit, *RATE):
            raise TooMany(limit, "aufrufe")
        params = request.query_params
        on = directory.enabled()
        clubs = directory.entries(params.get("q", ""), params.get("ort", "")) if on else []
        # enabled false: Die Plattform bietet keine Vereinssuche an (Plattform › Einstellungen)
        response = Response({"clubs": clubs, "enabled": on})
        response["Cache-Control"] = "public, max-age=300"
        response["Access-Control-Allow-Origin"] = "*"
        response["Vary"] = "Host"
        return response
