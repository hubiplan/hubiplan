"""„Meine Leitung“: was ein Konto selbst leitet (Web und Apps).

Mitarbeitende sehen hier Trainingsgruppen, Kurse, Mannschaften und Helferschichten, denen sie
zugeordnet sind. Mitglieder sehen Trainings und Kurse; ihre Mannschaften und Dienste stehen
schon im Mitgliederbereich. ``base`` ist der Anfang aller Adressen dieser Leitung.
"""

from __future__ import annotations

from access.leads import StaffAccess, employments_of
from access.modules import module_on
from core.tenancy import tenant_context
from helpers.services import mine_data
from registrations.leading import led_setups
from teams.services import teams_led
from training.leading import leads as leads_training


def _areas(access, *, staff: bool) -> list[str]:
    org = access.organization
    areas = []
    if module_on(org, "training") and leads_training(access):
        areas.append("training")
    if module_on(org, "registrations") and led_setups(access):
        areas.append("courses")
    if staff:
        if module_on(org, "teams") and teams_led(access).exists():
            areas.append("teams")
        if module_on(org, "helpers") and mine_data(access, org):
            areas.append("helpers")
    return areas


def leading_areas(user, portal_accesses) -> list[dict]:
    """Eine Zeile je Beschäftigung (auch ohne Zuordnung) und je Mitgliedschaft mit Leitung."""
    rows = []
    for employment in employments_of(user):
        access = StaffAccess(employment)
        org = employment.organization
        with tenant_context(org.pk, user.pk):
            areas = _areas(access, staff=True)
        rows.append(
            {
                "kind": "staff",
                "id": employment.pk,
                "org_id": org.pk,
                "org_name": org.display_name,
                "activity": employment.activity,
                "base": f"/api/leading/{employment.pk}/",
                "areas": areas,
            }
        )
    for access in portal_accesses:
        if access.contact_person_id is not None:
            continue
        with tenant_context(access.organization_id, user.pk):
            areas = _areas(access, staff=False)
        if areas:
            rows.append(
                {
                    "kind": "member",
                    "id": access.pk,
                    "org_id": access.organization_id,
                    "org_name": access.organization.display_name,
                    "activity": "",
                    "base": f"/api/portal/{access.pk}/",
                    "areas": areas,
                }
            )
    return rows
