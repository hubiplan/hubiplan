"""Zugang zum Mitgliederbereich eines angemeldeten Kontos finden."""

from __future__ import annotations

from rest_framework.exceptions import NotFound

from .models import PortalAccess
from .services import portal_accesses


def _portal_access(user, access_id: int) -> PortalAccess:
    access = next((a for a in portal_accesses(user) if a.pk == int(access_id)), None)
    if access is None:
        raise NotFound()
    return access
