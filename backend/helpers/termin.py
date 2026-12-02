"""Dienstpläne am Termin (angemeldet bei ``events/anschluesse.py``)."""

from __future__ import annotations

from events import anschluesse

from .models import HelperPlan


def related(event, viewer, modules: set[str], perms: set[str]) -> dict:
    if "helpers" not in modules or "helpers.view" not in perms:
        return {}
    plans = HelperPlan.objects.filter(
        organization=viewer.org, department__isnull=True, event=event
    ).order_by("pk")
    return {
        "helper_plans": [
            {"id": p.pk, "title": p.title, "status_label": p.get_status_display()} for p in plans
        ],
        "can_create_helper_plan": "helpers.edit" in perms,
    }


def register() -> None:
    anschluesse.register_related("helpers", related)
