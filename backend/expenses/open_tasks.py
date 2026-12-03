"""Offene Aufgaben der Auslagen unter „Zu erledigen“ (``members/open_tasks.py``)."""

from __future__ import annotations

from django.db.models import Q
from django.utils import timezone
from django.utils.translation import gettext

from access.catalog import FINANCE_EDIT
from members import open_tasks

from . import services
from .models import ExpenseClaim

S = ExpenseClaim.Status


def review_tasks(org, perms: set[str]) -> list[dict]:
    """Offene Aufgaben für die Startseite und die Finanzen-Übersicht."""
    if services.EDIT not in perms or not services.enabled(org):
        return []
    items = []
    review = (
        ExpenseClaim.objects.filter(organization=org, status__in=(S.SUBMITTED, S.CONFIRMED))
        .select_related("membership__person", "department")
        .prefetch_related("lines")
        .order_by("submitted_at")[:20]
    )
    for claim in review:
        if services.needs_confirm(claim):
            continue
        items.append(
            {
                "kind": "expense",
                "kind_label": gettext("Auslage prüfen"),
                "title": services.person_name(claim),
                "detail": (
                    f"{claim.number} · {services.comma(claim.total)} € · {claim.purpose[:60]}"
                ),
                "created_at": claim.submitted_at,
                "link": f"/finanzen/auslagen/{claim.pk}",
                "ref": claim.pk,
            }
        )
    approved = ExpenseClaim.objects.filter(organization=org, status=S.APPROVED).count()
    if approved and FINANCE_EDIT in perms:
        items.append(
            {
                "kind": "expense_pay",
                "kind_label": gettext("Auslagen auszahlen"),
                "title": gettext("{n} freigegeben").format(n=approved),
                "detail": gettext("Freigegebene Auslagen warten auf die Auszahlung"),
                "created_at": timezone.now(),
                "link": "/finanzen/auslagen?ansicht=approved",
            }
        )
    unreviewed = ExpenseClaim.objects.filter(
        Q(organization=org, self_approved=True, reviewed_at__isnull=True)
    ).count()
    if unreviewed:
        items.append(
            {
                "kind": "expense_review",
                "kind_label": gettext("Auslagen sichten"),
                "title": gettext("{n} selbst freigegeben").format(n=unreviewed),
                "detail": gettext("Eigene Auslagen der Kasse nachträglich sichten"),
                "created_at": timezone.now(),
                "link": "/finanzen/auslagen?ansicht=unreviewed",
            }
        )
    return items


def register() -> None:
    open_tasks.register("expenses", 63, "finance", review_tasks)
