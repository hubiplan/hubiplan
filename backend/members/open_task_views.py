"""View für die offenen Aufgaben des Vorstands (Fachlogik: ``open_tasks.py``)."""

from __future__ import annotations

from drf_spectacular.utils import extend_schema
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import OrgScopedMixin

from .open_tasks import (
    account_tasks,
    billing_tasks,
    booking_tasks,
    bookkeeping_tasks,
    circular_tasks,
    event_tasks,
    incoming_tasks,
    member_tasks,
    website_tasks,
)


@extend_schema(responses=dict)
class OpenTasksView(OrgScopedMixin, APIView):
    """Offene Aufgaben der Organisation, nach den Rechten des Benutzers."""

    def get(self, request, org_id: int):
        org, perms = self.org, self.org_permissions
        from admission.open_tasks import application_tasks
        from entries.open_tasks import entry_tasks
        from expenses.views import review_tasks as expense_tasks
        from feeproofs.open_tasks import proof_tasks
        from helpers.open_tasks import helper_tasks
        from meetings.open_tasks import meeting_tasks
        from obligations.open_tasks import obligation_tasks
        from organizations.setup_status import setup_tasks
        from privacy.open_tasks import breach_tasks
        from qualifications.open_tasks import qualification_tasks
        from todos.open_tasks import todo_tasks

        # Bereich je Quelle: Die Finanzen-Übersicht zeigt nur „finance“ (Menüprüfung 2, N-03)
        sources = [
            (
                "members",
                lambda: (
                    member_tasks(org, perms)
                    if org.keeps_members and "members" in (org.enabled_modules or [])
                    else []
                ),
            ),
            (
                "members",
                lambda: (
                    application_tasks(request.user, org, perms)
                    if "members" in (org.enabled_modules or [])
                    else []
                ),
            ),
            ("members", lambda: qualification_tasks(org, perms)),
            ("members", lambda: proof_tasks(org, perms)),
            ("events", lambda: event_tasks(org, perms)),
            (
                "finance",
                lambda: (
                    billing_tasks(org, perms)
                    + incoming_tasks(org, perms)
                    + bookkeeping_tasks(org, perms)
                    + expense_tasks(org, perms)
                ),
            ),
            ("bookings", lambda: booking_tasks(org, perms)),
            ("website", lambda: website_tasks(org, perms)),
            ("circulars", lambda: circular_tasks(request.user, org, perms)),
            ("accounts", lambda: account_tasks(org, perms)),
            ("meetings", lambda: meeting_tasks(org, perms)),
            ("helpers", lambda: helper_tasks(org, perms)),
            ("obligations", lambda: obligation_tasks(request.user, org, perms)),
            ("privacy", lambda: breach_tasks(org, perms)),
            ("entries", lambda: entry_tasks(org, perms)),
            ("todos", lambda: todo_tasks(request.user, org, perms)),
            # Unvollständige Pflichtpunkte der Einrichtung (S-02 + S-04)
            ("setup", lambda: setup_tasks(org, perms)),
        ]
        items: list[dict] = []
        for area, load in sources:
            for item in load():
                item.setdefault("area", area)
                items.append(item)
        items.sort(key=lambda item: not item.get("highlight", False))
        return Response({"items": items})
