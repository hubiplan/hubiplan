"""Öffentliche Views für Name, Symbol und Manifest der Instanz (``platform_public.py``)."""

from __future__ import annotations

from django.http import Http404, HttpResponse, JsonResponse
from drf_spectacular.utils import extend_schema
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from . import brand_icon
from .platform_public import PublicPlatformSerializer, _icon_file, appearance, manifest_data


class PublicPlatformView(APIView):
    """Erscheinungsbild der Instanz für die Anmeldeseite (ohne Anmeldung)."""

    permission_classes = [AllowAny]
    authentication_classes: list = []

    @extend_schema(responses=PublicPlatformSerializer)
    def get(self, request):
        response = Response(appearance(request))
        # Kurz zwischenspeichern: Änderungen sind nach spätestens fünf Minuten überall zu sehen.
        # Je Adresse ein anderes Bild (W7): Zwischenspeicher nach Host trennen
        response["Cache-Control"] = "public, max-age=300"
        response["Vary"] = "Host"
        return response


class PublicPlatformIconView(APIView):
    """Symbol der Instanz in einer festen Größe (ohne Anmeldung)."""

    permission_classes = [AllowAny]
    authentication_classes: list = []

    @extend_schema(responses={(200, "image/png"): bytes})
    def get(self, request, name: str):
        maskable = name == "maskable"
        size = 512 if maskable else int(name) if name.isdigit() else 0
        if size not in brand_icon.SIZES:
            raise Http404
        from .addresses import request_unit

        found = _icon_file(request_unit(request))
        if found is None:
            raise Http404
        response = HttpResponse(
            brand_icon.render(found[0], found[1], size, maskable=maskable),
            content_type="image/png",
        )
        response["Cache-Control"] = "public, max-age=3600"
        response["Vary"] = "Host"
        return response


class PublicManifestView(APIView):
    """Web-App-Manifest mit Name, Farbe und Symbol der Instanz (ohne Anmeldung)."""

    permission_classes = [AllowAny]
    authentication_classes: list = []

    @extend_schema(responses={(200, "application/manifest+json"): dict})
    def get(self, request):
        response = JsonResponse(manifest_data(request), content_type="application/manifest+json")
        response["Cache-Control"] = "public, max-age=300"
        response["Vary"] = "Host"
        return response
