"""Rolle „Vorstand“ für den Arbeitsbereich einer Einheit sicherstellen."""

from __future__ import annotations

from access.catalog import ROLES_EDIT, WEBCONTENT_EDIT, WEBSITE_EDIT, board_codes
from access.models import Role
from access.modules import module_on
from core.tenancy import tenant_context

from .models import Department

DEFAULT_BOARD_ROLE = "Vorstand"


def ensure_workspace_role(unit: Department) -> None:
    """Neuer Arbeitsbereich: eine Vorstandsrolle mit allen Rechten der Untereinheit."""
    if not unit.own_workspace:
        return
    with tenant_context(unit.pk):
        if not Role.objects.filter(organization=unit).exists():
            # Webseite nur, wenn sie für die Untereinheit eingeschaltet ist (siehe unten)
            perms = [
                c
                for c in board_codes(unit.type)
                if c.split(".")[0] not in ("webcontent", "website")
            ]
            Role.objects.create(organization=unit, name=DEFAULT_BOARD_ROLE, permissions=perms)
        if module_on(unit, "website"):
            # Eigene Webseite: wer Rollen verwaltet, darf auch die Webseite pflegen
            for role in Role.objects.filter(organization=unit):
                perms = set(role.permissions or [])
                if ROLES_EDIT in perms and WEBSITE_EDIT not in perms:
                    role.permissions = sorted(perms | {WEBSITE_EDIT, WEBCONTENT_EDIT})
                    role.save(update_fields=["permissions"])


def add_board_member(org, actor, email: str, first_name: str, last_name: str):
    """Die Plattformverwaltung setzt ein Vorstandsmitglied ein: Konto (falls neu), Rolle
    „Vorstand“ und deren Vergabe. Gibt Konto, ``neu angelegt`` und Rolle zurück."""
    from access.catalog import board_codes
    from access.models import Role, RoleAssignment
    from accounts.models import User
    from audit.log import diff, record, snapshot
    from core.tenancy import tenant_context

    user, created = User.objects.get_or_create(email=email)
    if created:
        user.set_unusable_password()
        user.first_name = first_name.strip()
        user.last_name = last_name.strip()
        user.save(update_fields=["password", "first_name", "last_name"])
    with tenant_context(org.pk):
        role, _ = Role.objects.get_or_create(
            organization=org,
            name=DEFAULT_BOARD_ROLE,
            defaults={"permissions": board_codes(org.type)},
        )
        assignment = RoleAssignment.objects.create(organization=org, role=role, user=user)
    record(
        org,
        actor,
        "create",
        assignment,
        {**diff({}, snapshot(assignment)), "vergeben durch": [None, "Plattformverwaltung"]},
    )
    return user, created, role
