"""View für die Zertifikatsabfrage des Proxys (Fachlogik: ``addresses.py``)."""

from __future__ import annotations

from drf_spectacular.utils import OpenApiParameter, extend_schema
from rest_framework.permissions import AllowAny
from rest_framework.views import APIView

from . import addresses
from .addresses import normalize_host


class TlsAskView(APIView):
    """Caddy fragt vor einem Zertifikat nach (on_demand_tls ask): 200 nur für eingetragene
    Adressen. Von außen gesperrt (deploy/caddy/site.caddy)."""

    permission_classes = [AllowAny]
    authentication_classes: list = []

    @extend_schema(
        parameters=[OpenApiParameter("domain", str, description="Angefragter Hostname")],
        responses={(200, "text/plain"): str, 404: None},
    )
    def get(self, request):
        from django.conf import settings
        from django.http import HttpResponse, HttpResponseNotFound

        from core.ratelimit import from_proxy

        # Nur Caddy fragt hier (Gesamtaudit 11.11. S-02)
        if not from_proxy(request):
            return HttpResponseNotFound()
        # Caddys eigene Frage kommt ohne Weiterleitungs-Kopfzeilen; trägt eine Anfrage sie, kam
        # sie von außen durch den Proxy (Sicherheitsprüfung 29.11.2026, L-01)
        if "HTTP_X_FORWARDED_FOR" in request.META:
            return HttpResponseNotFound()
        domain = normalize_host(request.GET.get("domain", ""))
        if (
            not getattr(settings, "ADDRESSES_FROM_LIST", False)
            or domain not in addresses.listed_hosts()
        ):
            return HttpResponseNotFound()
        return HttpResponse("ok", content_type="text/plain")
