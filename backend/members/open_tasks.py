"""Offene Aufgaben für die Startseite: Vorgänge, die eine Entscheidung brauchen.

Die Liste ist nur ein Einstieg; entschieden wird weiter in der jeweiligen
Fachansicht (Anfragen, Mitgliedsakte, Termin). Jede Art erscheint nur mit dem
Recht, das die Entscheidung erfordert.
"""

from __future__ import annotations

from collections.abc import Callable

from django.utils.translation import gettext

from access.catalog import (
    MEMBERS_EDIT,
    PHOTOS_EDIT,
)
from organizations.models import Organization

LIMIT = 20
# Termine mit Zu-/Absagen, die bald stattfinden
EVENT_DAYS = 14
# Rundschreiben-Entwürfe, die so lange liegen, erscheinen unter „Zu erledigen“
DRAFT_DAYS = 7
# Der Kontoauszug des Vormonats erscheint ab diesem Tag des Monats unter „Zu erledigen“
STATEMENT_GRACE_DAYS = 5


def person_name(membership) -> str:
    p = membership.person
    return f"{p.first_name} {p.last_name}"


# Quellen der Fachmodule, angemeldet in ihrer ``apps.py``: Platz in der Liste, Bereich (die
# Finanzen-Übersicht zeigt nur „finance“, Menüprüfung 2, N-03) und ``laden(org, perms)``, mit
# ``with_user`` ``laden(user, org, perms)``.
_sources: dict[str, tuple[int, str, Callable, bool]] = {}


def register(name: str, order: int, area: str, load: Callable, *, with_user: bool = False) -> None:
    _sources[name] = (order, area, load, with_user)


def source_tasks(user, org, perms: set[str]) -> list[tuple[int, str, list[dict]]]:
    """Einträge je angemeldeter Quelle: ``(Platz, Bereich, Einträge)``."""
    found = []
    for order, area, load, with_user in _sources.values():
        items = load(user, org, perms) if with_user else load(org, perms)
        found.append((order, area, items))
    return found


def member_tasks(org: Organization, perms: set[str]) -> list[dict]:
    from .models import TransferRequest
    from .photo_models import MemberPhoto

    items: list[dict] = []
    if MEMBERS_EDIT in perms:
        for tr in TransferRequest.objects.filter(
            from_org=org, status=TransferRequest.Status.PENDING
        ).select_related("person", "to_org")[:LIMIT]:
            items.append(
                {
                    "kind": "transfer",
                    "kind_label": gettext("Wechselanfrage"),
                    "title": f"{tr.person.first_name} {tr.person.last_name}",
                    "detail": gettext("{org} möchte aufnehmen").format(org=tr.to_org.display_name),
                    "created_at": tr.created_at,
                    "link": "/mitglieder/anfragen",
                }
            )
    if PHOTOS_EDIT in perms:
        for photo in MemberPhoto.objects.filter(
            organization=org, status=MemberPhoto.Status.PENDING
        ).select_related("membership__person")[:LIMIT]:
            items.append(
                {
                    "kind": "photo",
                    "kind_label": gettext("Foto freigeben"),
                    "title": person_name(photo.membership),
                    "detail": gettext("hat ein Foto hochgeladen"),
                    "created_at": photo.created_at,
                    "link": f"/mitglieder/{photo.membership_id}",
                    "ref": photo.pk,
                    "membership": photo.membership_id,
                }
            )
    return items
