"""View für die Terminauswahl einer Aufgabe (Fachlogik: ``event_links.py``)."""

from __future__ import annotations

from rest_framework.response import Response
from rest_framework.views import APIView

from .event_links import viewer_for


class EventChoicesView(APIView):
    def get(self, request, org_id=None, dept_id=None):
        from .access import scope_for

        scope = scope_for(request.user, org_id, dept_id)
        viewer = viewer_for(request.user, scope)
        items = []
        if viewer:
            items = list(
                viewer.events()
                .filter(organization=scope.org, department_id=scope.department_id)
                .order_by("-starts_at", "pk")
                .values("id", "title", "starts_at", "is_cancelled")[:2000]
            )
        return Response({"items": items})
