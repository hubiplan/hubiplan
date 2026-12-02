"""Nach der Aufnahme über den Online-Antrag: Einladung in den Mitgliederbereich.

Angemeldet bei ``admission/services.py`` (``register_inviter``).
"""

from __future__ import annotations

from access.modules import module_on
from admission import services as admission_services

from . import services


def invite(org, membership, user) -> None:
    if not (getattr(org, "member_portal_enabled", False) and module_on(org, "portal")):
        return
    if membership.person.is_organization:
        return
    try:
        access = services.ensure_access(org, membership, user)
        services.send_access_mail(org, access, user)
    except Exception:  # noqa: BLE001 - Aufnahme gilt, Einladung kann später erfolgen
        return


def register() -> None:
    admission_services.register_inviter("portal", invite)
