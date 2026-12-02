"""View für die offenen Aufgaben des Vorstands (Fachlogik: ``open_tasks.py``)."""

from __future__ import annotations

from drf_spectacular.utils import extend_schema
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import OrgScopedMixin
from organizations.setup_status import setup_tasks
from qualifications.open_tasks import qualification_tasks

from .open_tasks import member_tasks, source_tasks


@extend_schema(responses=dict)
class OpenTasksView(OrgScopedMixin, APIView):
    """Offene Aufgaben der Organisation, nach den Rechten des Benutzers."""

    def get(self, request, org_id: int):
        org, perms = self.org, self.org_permissions
        keeps = org.keeps_members and "members" in (org.enabled_modules or [])
        # Bereich je Quelle: Die Finanzen-Übersicht zeigt nur „finance“ (Menüprüfung 2, N-03).
        # Die Fachmodule melden ihre Quellen in ``open_tasks.register`` an.
        found = [
            (10, "members", member_tasks(org, perms) if keeps else []),
            (30, "members", qualification_tasks(org, perms)),
            *source_tasks(request.user, org, perms),
            # Unvollständige Pflichtpunkte der Einrichtung (S-02 + S-04)
            (1000, "setup", setup_tasks(org, perms)),
        ]
        items: list[dict] = []
        for _order, area, loaded in sorted(found, key=lambda source: source[0]):
            for item in loaded:
                item.setdefault("area", area)
                items.append(item)
        items.sort(key=lambda item: not item.get("highlight", False))
        return Response({"items": items})
