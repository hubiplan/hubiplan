"""Prüfung der Hochladelinks von KI-Assistenten; die KI-Schnittstelle meldet sich hier an."""

from __future__ import annotations

from .models import ImageUploadLink

# Prüfung für Links, die ein KI-Assistent angelegt hat; die KI-Schnittstelle meldet sie an
_grant_checks: list = []


def register_grant_check(check) -> None:
    if check not in _grant_checks:
        _grant_checks.append(check)


def _grant_ok(link: ImageUploadLink) -> bool:
    """Link eines KI-Assistenten (Gesamtaudit 15.11., MCP-06): Verbindung aktiv, Modul
    „KI-Assistenten“ an und die Person darf noch Inhalte der Webseite bearbeiten.
    Ohne angemeldete Prüfung gilt kein solcher Link."""
    from access.catalog import WEBCONTENT_EDIT
    from access.permissions import permissions_in
    from core.tenancy import user_view

    if not _grant_checks or not all(check(link) for check in _grant_checks):
        return False
    with user_view(link.created_by_id):
        return WEBCONTENT_EDIT in permissions_in(link.created_by, link.organization)
