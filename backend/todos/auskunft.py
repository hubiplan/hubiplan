"""Beitrag der Aufgaben zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``).

Persönliche, nicht geteilte Aufgaben nur mit Status und Daten: Ihren Inhalt sieht in HUBIplan
nur die Person selbst.
"""

from __future__ import annotations

from members import auskunft
from members.auskunft import rows

from .models import (
    Todo,
    TodoNotice,
    TodoPreference,
    TodoReminder,
    TodoReminderConfig,
    TodoShare,
)


def _todo(t, content: bool) -> dict:
    data = {
        "status": t.get_status_display(),
        "frist": t.due_date,
        "angelegt": t.created_at,
        "erledigt": t.done_at,
        "geteilt": t.shared,
    }
    if content:
        data["titel"] = t.title
    return data


def konto(user, org_ids: list[int]) -> dict:
    """Eigene und mit dem Konto geteilte Aufgaben dieser Einheiten, Einstellungen, Erinnerungen."""
    own = Todo.objects.filter(
        owner=user, organization_id__in=org_ids, deleted_at__isnull=True
    ).order_by("created_at")
    shared_with = (
        Todo.objects.filter(shares__user=user, organization_id__in=org_ids, deleted_at__isnull=True)
        .distinct()
        .order_by("created_at")
    )
    return {
        "eigene": [_todo(t, t.shared) for t in own],
        "mit_dir_geteilt": [_todo(t, True) for t in shared_with],
        "freigaben": TodoShare.objects.filter(user=user, organization_id__in=org_ids).count(),
        "einstellungen": rows(TodoPreference.objects.filter(user=user)),
        "erinnerungen": rows(
            TodoReminderConfig.objects.filter(user=user, organization_id__in=org_ids)
        ),
        "geplante_erinnerungen": TodoReminder.objects.filter(
            user=user, organization_id__in=org_ids
        ).count(),
        "hinweise": TodoNotice.objects.filter(user=user, organization_id__in=org_ids).count(),
    }


def register() -> None:
    auskunft.register_account_part("aufgaben", konto)
