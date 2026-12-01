"""Zugang zum Mitgliederbereich eines angemeldeten Kontos finden."""

from __future__ import annotations

from rest_framework.exceptions import NotFound

from . import services
from .models import PortalAccess


def _portal_access(user, access_id: int) -> PortalAccess:
    access = next((a for a in services.portal_accesses(user) if a.pk == int(access_id)), None)
    if access is None:
        raise NotFound()
    return access
