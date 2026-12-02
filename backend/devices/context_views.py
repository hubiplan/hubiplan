"""Abteilungen und Zugänge eines Kontos, dazu ob es die App verbinden darf (Web und App)."""

from __future__ import annotations

from drf_spectacular.utils import extend_schema
from rest_framework.response import Response
from rest_framework.views import APIView

from memberaccess import services
from portal.department_views import department_summary
from portal.member_views import portal_summary

from .access import may_connect


@extend_schema(responses=dict)
class MyContextsView(APIView):
    """Abteilungen mit Rechten und Mitgliedschaften im Mitgliederbereich."""

    def get(self, request):
        return Response(
            {
                "departments": [
                    department_summary(ctx)
                    for ctx in sorted(
                        services.department_contexts(request.user).values(),
                        key=lambda c: (c.club.display_name, c.department.display_name),
                    )
                ],
                "portal": [portal_summary(a) for a in services.portal_accesses(request.user)],
                # Darf das Konto die App verbinden (Mitgliederbereich oder etwas zu verwalten)?
                "app": may_connect(request.user),
            }
        )
