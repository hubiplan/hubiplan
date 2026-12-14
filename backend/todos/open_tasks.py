import datetime

from django.utils.formats import date_format
from django.utils.translation import gettext

from members import open_tasks

from .access import can_edit, scope_for, visible
from .reminders import highlight, reminder_configs


def todo_tasks(user, org, perms, department_id=None):
    if "todos.view" not in perms:
        return []
    scope = scope_for(user, org.pk, department_id)
    from .remote import fresh_rows

    rows = [
        t
        for t in fresh_rows(
            visible(user, scope).filter(status="open").order_by("due_date", "-created_at")
        )
        if t.status == "open"
    ]
    dated = [t for t in rows if t.due_date]
    undated = [t for t in rows if not t.due_date][:5]
    # Hervorhebung je Aufgabe einmal, Erinnerungseinstellungen in einer Abfrage (Leistung 14.12.)
    configs = reminder_configs(dated, user)
    marks = {t.pk: highlight(t, user, configs=configs) for t in dated + undated}
    dated.sort(
        key=lambda t: (
            not marks[t.pk]["highlight"],
            t.due_date,
            t.due_time or datetime.time.max,
        )
    )
    return [
        {
            "kind": "todo",
            "kind_label": gettext("Aufgabe"),
            "title": t.title,
            "detail": (
                date_format(t.due_date, "SHORT_DATE_FORMAT", use_l10n=True)
                if t.due_date
                else gettext("ohne Frist")
            ),
            "created_at": t.created_at,
            "ref": t.pk,
            "link": f"/aufgaben?aufgabe={t.pk}",
            "version": t.version,
            "can_edit": can_edit(t, user, scope) and not t.per_unit,
            **marks[t.pk],
        }
        for t in dated + undated
    ]


def register() -> None:
    open_tasks.register("todos", 160, "todos", todo_tasks, with_user=True)
