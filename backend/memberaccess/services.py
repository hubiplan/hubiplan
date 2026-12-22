"""Welche Zugänge hat ein Konto, und welche Rechte geben Ämter in Untereinheiten?

Fast alle Fachmodule fragen das; deshalb liegt es hier direkt über den Mitgliedern und nicht im
Mitgliederbereich (``portal``), der darauf aufbaut.
"""

from __future__ import annotations

import datetime
from dataclasses import dataclass, field

from access.catalog import effective_for
from access.models import RoleAssignment
from access.modules import module_on
from accounts.mfa_policy import gate
from core.tenancy import tenant_context
from members.models import ContactPerson, DepartmentRoleHolder, Membership, today
from organizations.models import Department, Organization
from organizations.tree import UnitTree

from .models import PortalAccess


@dataclass
class DepartmentContext:
    department: Department
    club: Organization
    # None: das Amt hängt an einer Beschäftigung (Mitarbeitende), nicht an einer Mitgliedschaft
    membership_id: int | None
    permissions: set[str] = field(default_factory=set)


def accesses_of(user) -> list[PortalAccess]:
    if not user.is_authenticated:
        return []
    return list(
        PortalAccess.objects.filter(user=user, organization__is_active=True).select_related(
            "organization", "organization__parent"
        )
    )


def _is_current(membership: Membership, on: datetime.date) -> bool:
    return membership.current_period(on) is not None


def _member_offices(user) -> list[tuple[Organization, int]]:
    """Vereine, in denen das Konto über die eigene Mitgliedschaft Ämter haben kann."""
    rows = []
    for access in accesses_of(user):
        # Ämter gehören dem Mitglied selbst: Ansprechpartner und Erziehungsberechtigte
        # erben sie nicht (Sicherheitsprüfung 26.11.2026, A-H05)
        if access.contact_person_id is not None:
            continue
        club = access.organization
        if club.type != Organization.Type.CLUB or not club.department_access_enabled:
            continue
        rows.append((club, access.membership_id))
    return rows


def _staff_offices(user, on: datetime.date) -> list[Organization]:
    """Vereine, in denen das Konto aus einer Beschäftigung Rollen von Untereinheiten hat."""
    if not user.is_authenticated:
        return []
    ids = (
        RoleAssignment.all_objects.active(on)
        .filter(user=user, employment__isnull=False, role__department__isnull=False)
        .values("organization_id")
    )
    return list(
        Organization.objects.filter(
            pk__in=ids,
            is_active=True,
            type=Organization.Type.CLUB,
            department_access_enabled=True,
        )
    )


def _add_offices(result: dict[int, DepartmentContext], club, membership_id, holders) -> None:
    """Rechte aus den Rollen ``holders`` eintragen, samt aller Untereinheiten darunter."""
    found: dict[int, set[str]] = {}
    for holder in holders:
        perms = effective_for(holder.role.permissions, club, dept=True)
        if not perms:
            continue
        dept = holder.role.department
        ctx = result.setdefault(dept.pk, DepartmentContext(dept, club, membership_id, set()))
        ctx.permissions |= perms
        found[dept.pk] = ctx.permissions
    if not found:
        return
    # Eine Rolle gilt auch für alle Untereinheiten darunter
    tree = UnitTree.of(club.pk)
    for dept_id, perms in found.items():
        for sub_id in tree.subtree(dept_id)[1:]:
            if not tree.nodes[sub_id].is_active:
                continue
            sub = result.get(sub_id)
            if sub is None:
                sub = result[sub_id] = DepartmentContext(
                    Department.objects.get(pk=sub_id), club, membership_id, set()
                )
            sub.permissions |= perms


def department_contexts(user) -> dict[int, DepartmentContext]:
    """Abteilungen, in denen der Benutzer über eine Abteilungsrolle Rechte hat: als Mitglied
    über den Mitgliederzugang oder als Mitarbeitende über eine Beschäftigung."""
    result: dict[int, DepartmentContext] = {}
    on = today()
    # Von oben verwaltete Untereinheiten: ihre Rollen sind reine Ämter
    usable = {"role__department__is_active": True, "role__department__self_managed": True}
    for club, membership_id in _member_offices(user):
        with tenant_context(club.pk, user.pk):
            membership = Membership.objects.filter(pk=membership_id).first()
            if membership is None or not _is_current(membership, on):
                continue
            holders = DepartmentRoleHolder.objects.active(on).filter(
                membership=membership, **usable
            )
            _add_offices(result, club, membership.pk, holders.select_related("role__department"))
    for club in _staff_offices(user, on):
        with tenant_context(club.pk, user.pk):
            holders = RoleAssignment.all_objects.active(on).filter(
                organization=club, user=user, employment__isnull=False, **usable
            )
            _add_offices(result, club, None, holders.select_related("role__department"))
    # Pflicht-2FA: Rollenverwaltung ruht nach der Übergangsfrist ohne zweiten Faktor

    for ctx in result.values():
        ctx.permissions = gate(user, ctx.permissions)
    return result


def portal_accesses(user) -> list[PortalAccess]:
    """Mitgliedschaften, die der Benutzer im Mitgliederbereich sehen darf."""
    return [
        a
        for a in accesses_of(user)
        if a.organization.type == Organization.Type.CLUB and module_on(a.organization, "portal")
    ]


def contact_may(access, user, *, invoices: bool = False, represent: bool = False) -> bool:
    """Darf dieser Zugang für das Mitglied Rechnungen sehen bzw. es vertreten?

    Das Mitglied selbst immer. Ansprechpartner nur mit den Häkchen „erhält Rechnungen“ bzw.
    „vertritt“; Erziehungsberechtigte immer (Sicherheitsprüfung 26.11.2026, A-H05). Gelesen
    wird im Bereich des Vereins, sonst blendet RLS den Ansprechpartner aus.
    """
    if access.contact_person_id is None:
        return True
    with tenant_context(access.organization_id, user.pk):
        cp = ContactPerson.objects.filter(pk=access.contact_person_id).first()
    if cp is None:
        return False
    if cp.is_guardian:
        return True
    return (not invoices or cp.receives_invoices) and (not represent or cp.represents)
