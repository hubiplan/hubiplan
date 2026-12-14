"""Offene Aufgaben des Mitgliederbereichs unter „Zu erledigen“ (``members/open_tasks.py``)."""

from __future__ import annotations

from django.utils.translation import gettext, ngettext

from access.catalog import (
    MEMBERS_EDIT,
    ROLES_EDIT,
)
from access.modules import module_on
from accounts.mfa_policy import preload_mfa
from core.i18n import date_text
from members import open_tasks
from members.open_tasks import LIMIT, person_name
from organizations.models import Organization


def request_tasks(org: Organization, perms: set[str]) -> list[dict]:
    """Datenänderungen und Kündigungen aus dem Mitgliederbereich, die entschieden werden müssen."""
    from portal.models import CancellationRequest, ChangeRequest

    items: list[dict] = []
    if MEMBERS_EDIT in perms:
        for cr in ChangeRequest.objects.filter(
            organization=org, status=ChangeRequest.Status.PENDING
        ).select_related("membership__person")[:LIMIT]:
            items.append(
                {
                    "kind": "change_request",
                    "kind_label": gettext("Datenänderung"),
                    "title": person_name(cr.membership),
                    "detail": gettext("möchte eigene Daten ändern"),
                    "created_at": cr.created_at,
                    "link": "/mitglieder/anfragen/aenderungen",
                    "ref": cr.pk,
                    "membership": cr.membership_id,
                }
            )
        for c in CancellationRequest.objects.filter(
            organization=org, status=CancellationRequest.Status.PENDING
        ).select_related("membership__person")[:LIMIT]:
            items.append(
                {
                    "kind": "cancellation",
                    "kind_label": gettext("Kündigung"),
                    "title": person_name(c.membership),
                    "detail": gettext("kündigt zum {date}").format(date=date_text(c.exit_date)),
                    "created_at": c.created_at,
                    "link": "/mitglieder/anfragen/kuendigungen",
                    "ref": c.pk,
                    "membership": c.membership_id,
                }
            )
    return items


def account_tasks(org: Organization, perms: set[str]) -> list[dict]:
    """Konten, deren Einladung abgelaufen ist (Menüprüfung 2, N-03)."""
    from portal.accounts import account_data, collect

    if ROLES_EDIT not in perms:
        return []
    rows = list(collect(org, perms).values())
    # Zwei-Faktor-Stand aller Konten in einer Abfrage statt je Konto (Leistung 14.12.2026)
    preload_mfa([r["user"] for r in rows])
    expired = [a for a in (account_data(r) for r in rows) if a["invitation_expired"]]
    if not expired:
        return []
    n = len(expired)
    return [
        {
            "kind": "accounts_expired",
            "area": "accounts",
            "kind_label": gettext("Konten"),
            "title": ngettext(
                "Einladung von {n} Konto abgelaufen", "Einladungen von {n} Konten abgelaufen", n
            ).format(n=n),
            "detail": gettext("Anmeldelink erneut senden"),
            "created_at": None,
            "link": "/einstellungen/konten?filter=expired",
        }
    ]


def _requests_if_members(org: Organization, perms: set[str]) -> list[dict]:
    # wie die übrigen Mitgliederaufgaben nur, wo der Verein Mitglieder führt
    if org.keeps_members and module_on(org, "members"):
        return request_tasks(org, perms)
    return []


def register() -> None:
    open_tasks.register("portal.requests", 5, "members", _requests_if_members)
    open_tasks.register("portal.accounts", 100, "accounts", account_tasks)
