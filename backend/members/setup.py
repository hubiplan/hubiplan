"""Einrichtungspunkte dieses Bereichs für Einstellungen › Einrichtung (Konzept S-02).

Angemeldet in ``apps.py`` bei ``organizations.setup_status``.
"""

from __future__ import annotations

from access.catalog import MEMBERS_VIEW
from access.modules import module_on
from customfields.models import FieldDefinition
from organizations.setup_status import counted


def points(org, perms: set[str]) -> dict[str, dict]:
    from members.models import HonoraryTitle, MemberType

    if MEMBERS_VIEW not in perms or not module_on(org, "members"):
        return {}
    points = {
        "/mitglieder/einrichtung/zusatzfelder": counted(
            False, FieldDefinition.objects.filter(organization=org).count()
        ),
    }
    if org.keeps_members:
        points["/mitglieder/einrichtung/mitgliedsarten"] = counted(
            True, MemberType.objects.filter(organization=org).count()
        )
    if module_on(org, "awards"):
        points["/mitglieder/einrichtung/ehrungen"] = counted(
            False, HonoraryTitle.objects.filter(organization=org).count()
        )
    return points
