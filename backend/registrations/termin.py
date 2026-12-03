"""Anmeldungen am Termin: kurzer Stand in der Terminansicht und Regeln für Termine.

Angemeldet bei ``events/anschluesse.py`` (``registrations/apps.py``).
"""

from __future__ import annotations

from django.utils.translation import gettext

from core.tenancy import tenant_context
from events import anschluesse
from events.models import Event
from events.services import Viewer, federation_of

from . import services as reg
from .models import Registration


def registration_data(event: Event, viewer: Viewer) -> dict | None:
    """Verbindliche Anmeldung am Termin (Modul „Anmeldungen“), nur ein kurzer Stand;
    Einzelheiten unter ``<termin>/registration/``."""
    if viewer.kind == "org" and event.organization_id != viewer.org.pk:
        return _club_registration_data(event, viewer)
    if not reg.module_on(viewer.org):
        return None
    setup = reg.setup_of(event)
    can_setup = (
        viewer.kind == "org"
        and viewer.owns(event)
        and viewer.can_edit(event)
        and "registrations.edit" in viewer.perms
    )
    if setup is None:
        return {"enabled": False, "can_setup": can_setup} if can_setup else None
    value = reg.state(setup)
    return {
        "enabled": True,
        "state": value,
        "state_text": reg.state_text(setup, value),
        "closes_at": setup.closes_at,
        "free": reg.free(setup),
        "can_setup": can_setup,
        "can_view_list": viewer.kind == "org"
        and viewer.owns(event)
        and "registrations.view" in viewer.perms,
        "can_register": viewer.kind == "member",
    }


def _club_registration_data(event: Event, viewer: Viewer) -> dict | None:
    """Termin des Dachverbands im Vereinskalender: Sammelanmeldung durch den Verein (A8)."""
    fed = federation_of(viewer.org)
    if (
        fed is None
        or event.organization_id != fed.pk
        or not reg.module_on(fed)
        or "registrations.edit" not in viewer.perms
        or "members.view" not in viewer.perms
    ):
        return None
    with tenant_context(fed.pk):
        setup = reg.setup_of(event)
        if setup is None or not setup.club_registration:
            return None
        value = reg.state(setup)
        return {
            "enabled": True,
            "state": value,
            "state_text": reg.state_text(setup, value),
            "closes_at": setup.closes_at,
            "free": reg.free(setup),
            "can_setup": False,
            "can_view_list": False,
            "can_register": False,
            "club_register": True,
        }


def rsvp_blocker(event: Event) -> str | None:
    if reg.setup_of(event) is not None:
        return gettext(
            "Der Termin hat eine verbindliche Anmeldung. Zu- und Absagen gibt es dann nicht."
        )
    return None


def delete_blocker(event: Event) -> str | None:
    if Registration.objects.filter(setup__event=event).exists():
        return gettext(
            "Zu diesem Termin gibt es Anmeldungen. Bitte den Termin absagen statt ihn zu löschen."
        )
    return None


def register() -> None:
    anschluesse.register_detail("registration", registration_data)
    anschluesse.register_rsvp_blocker("registrations", rsvp_blocker)
    anschluesse.register_delete_blocker("registrations", delete_blocker)
    # Abgesagt: Anmeldungen kostenfrei stornieren, Rechnungen gutschreiben (A3)
    anschluesse.register_on_cancelled("registrations", reg.event_cancelled)
