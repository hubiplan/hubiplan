"""Offene Datenpannen unter „Zu erledigen“ für alle, die die Datenschutz-Werkzeuge pflegen."""

from __future__ import annotations

from django.utils import timezone
from django.utils.translation import gettext

from members import open_tasks

from . import fassungen, vertraulichkeit
from .access import EDIT, VIEW
from .services import breach_status, open_breaches


def breach_tasks(org, perms: set[str]) -> list[dict]:
    if EDIT not in perms or org.type not in ("club", "federation"):
        return []
    now = timezone.now()
    items = []
    for b in open_breaches(org):
        status = breach_status(b, now)
        deadline = timezone.localtime(b.report_deadline)
        if status == "overdue":
            detail = gettext("Meldefrist abgelaufen am {date}")
        elif status == "report_due":
            detail = gettext("Meldung an die Aufsichtsbehörde bis {date}")
        else:
            detail = gettext("noch nicht abgeschlossen")
        items.append(
            {
                "kind": "breach",
                "area": "privacy",
                "kind_label": gettext("Datenpanne"),
                "title": b.title,
                "detail": detail.format(date=f"{deadline:%d.%m.%Y %H:%M}"),
                "created_at": b.created_at,
                "ref": b.pk,
                "link": f"/dsgvo/datenpannen?panne={b.pk}",
                "highlight": status in ("overdue", "report_due"),
            }
        )
    return items


def concept_tasks(user, org, perms: set[str]) -> list[dict]:
    """Bitte um Freigabe des Datenschutzkonzepts an die Vertreter nach § 26 BGB: wenn noch
    keine Fassung freigegeben ist oder sich die Angaben seit der letzten geändert haben."""

    if VIEW not in perms or org.type not in ("club", "federation"):
        return []
    if not fassungen.represents(user, org):
        return []
    last = fassungen.latest(org)
    if last is None:
        detail = gettext("Noch keine Fassung freigegeben")
    elif last.fingerprint != fassungen.fingerprint(org):
        detail = gettext("Geändert seit Fassung {number}").format(number=last.number)
    else:
        return []
    return [
        {
            "kind": "privacy_concept",
            "area": "privacy",
            "kind_label": gettext("Datenschutz"),
            "title": gettext("Datenschutzkonzept freigeben"),
            "detail": detail,
            "created_at": last.approved_at if last else timezone.now(),
            "ref": last.number if last else 0,
            "link": "/dsgvo/konzept",
            "highlight": False,
        }
    ]


def pledge_tasks(user, org, perms: set[str]) -> list[dict]:
    """Eigene Verpflichtung auf Vertraulichkeit bestätigen, für jede Person mit einer Rolle,
    für die der Verein sie verlangt, sobald das Datenschutzkonzept einmal freigegeben ist."""

    if org.type not in ("club", "federation") or not user.is_authenticated:
        return []
    if not vertraulichkeit.asked(org):
        return []
    if user.pk not in vertraulichkeit.required_users(org):
        return []
    if user.pk in vertraulichkeit.confirmed_users(org):
        return []
    return [
        {
            "kind": "privacy_pledge",
            "area": "privacy",
            "kind_label": gettext("Datenschutz"),
            "title": gettext("Verpflichtung auf Vertraulichkeit bestätigen"),
            "detail": gettext("Einmal für deine Aufgaben im Verein"),
            "created_at": timezone.now(),
            "ref": user.pk,
            "link": "/vertraulichkeit",
            "highlight": False,
        }
    ]


def register() -> None:
    open_tasks.register("privacy", 140, "privacy", breach_tasks)
    open_tasks.register("privacy-concept", 141, "privacy", concept_tasks, with_user=True)
    open_tasks.register("privacy-pledge", 142, "privacy", pledge_tasks, with_user=True)
