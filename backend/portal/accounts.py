"""Konten des Mitgliederbereichs einer Einheit zusammenstellen."""

from __future__ import annotations

import datetime

from django.utils import timezone

from access.api_base import has_needed
from access.catalog import LOGINS_VIEW, ROLES_VIEW
from access.models import RoleAssignment
from accounts.mfa_policy import has_mfa
from accounts.tokens import INVITATION_DAYS, is_invitation
from memberaccess.models import PortalAccess


def _name(person) -> str:
    return f"{person.first_name} {person.last_name}".strip()


def collect(org, perms: set[str]) -> dict[int, dict]:
    """Konten der Einheit, je Konto eine Zeile (intern mit Rolle und Zugang)."""
    from members.models import Membership

    rows: dict[int, dict] = {}

    def row(user) -> dict:
        if user.pk not in rows:
            rows[user.pk] = {
                "user": user,
                "name": user.get_full_name(),
                "membership": None,
                "roles": [],
                "rights": False,
                "assignment": None,
                "access": None,
            }
        return rows[user.pk]

    if has_needed(perms, ROLES_VIEW):
        assignments = (
            RoleAssignment.objects.filter(organization=org, user__isnull=False, name="")
            .active()
            .select_related("user", "role", "person")
            .order_by("valid_from")
        )
        for a in assignments:
            r = row(a.user)
            r["roles"].append(a.role.name)
            r["rights"] = r["rights"] or bool(a.role.permissions)
            r["assignment"] = r["assignment"] or a
            if a.person_id:
                r["name"] = _name(a.person)
                membership = (
                    Membership.objects.filter(organization=org, person_id=a.person_id)
                    .order_by("-pk")
                    .values_list("pk", flat=True)
                    .first()
                )
                r["membership"] = r["membership"] or membership
    if has_needed(perms, LOGINS_VIEW):
        accesses = PortalAccess.objects.filter(organization=org).select_related(
            "user", "membership__person"
        )
        for access in accesses:
            if access.user_id not in rows and has_board_role(org, access.user_id, perms):
                continue
            r = row(access.user)
            r["access"] = access
            r["membership"] = access.membership_id
            r["name"] = _name(access.membership.person)
    return rows


def has_board_role(org, user_id: int, perms: set[str]) -> bool:
    """Konto hat eine Rolle der Einheit, aber hier fehlt das Recht, Rollen zu lesen."""
    if has_needed(perms, ROLES_VIEW):
        return False
    return RoleAssignment.objects.filter(organization=org, user_id=user_id).active().exists()


def account_data(r: dict) -> dict:
    user = r["user"]
    awaiting = is_invitation(user)
    old = timezone.now() - datetime.timedelta(days=INVITATION_DAYS)
    mfa = has_mfa(user)
    return {
        "id": user.pk,
        "name": r["name"] or user.email,
        "email": user.email,
        "membership": r["membership"],
        "roles": r["roles"],
        "rights": r["rights"],
        "member_area": r["access"] is not None,
        "last_login": user.last_login,
        "awaiting_password": awaiting,
        "invitation_expired": awaiting and user.date_joined < old,
        "has_mfa": mfa,
        "mfa_missing": not mfa and user.mfa_required_by is not None,
    }
