"""View für den Stand der Einrichtung (Fachlogik: ``setup_status.py``)."""

from __future__ import annotations

from drf_spectacular.utils import extend_schema
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import OrgScopedMixin

from .setup_status import setup_status


@extend_schema(responses=dict)
class SetupStatusView(OrgScopedMixin, APIView):
    """Stand der Einrichtung je Punkt, nach den Rechten des Benutzers."""

    def get(self, request, org_id: int):
        return Response({"items": setup_status(self.org, self.org_permissions)})
