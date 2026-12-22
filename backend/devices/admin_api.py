"""Verwaltung in der App (Schritt A8): Vorstandszugang und Schnittstelle ``/api/app/v1/admin/``.

Die App zeigt den Reiter „Verwaltung“ nur Konten mit Verwaltungsrechten. Daten gibt es erst
nach dem Freischalten mit Passwort und Zwei-Faktor-Code; dann gilt ein eigener Schlüssel
(``hpa_…``) nur für ``/api/app/v1/admin/u/<Einheit>/…``. Rechte und Datenbereich prüfen die
Ansichten wie im Browser (``OrgScopedMixin``, RLS); die App darf nie mehr als der Browser.
"""

from __future__ import annotations

import logging

from allauth.mfa.models import Authenticator
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.permissions import IsAuthenticated

from access.api_base import OrgScopedMixin
from access.catalog import (
    BILLING_EDIT,
    BILLING_VIEW,
    CARDS_EDIT,
    CIRCULARS_EDIT,
    COMPETITIONS_EDIT,
    EVENTS_EDIT,
    EVENTS_VIEW,
    FINANCE_EDIT,
    FINANCE_VIEW,
    MEMBERS_EDIT,
    MEMBERS_VIEW,
    PARTNERS_EDIT,
    PARTNERS_VIEW,
    PHOTOS_EDIT,
    RESULTS_EDIT,
    ROLES_EDIT,
    ROLES_VIEW,
)
from access.modules import active_modules, module_on
from access.permissions import organizations_for, paused_permissions
from audit.log import current_via
from core import change_context as tracking
from core.ratelimit import TooMany, too_many
from memberaccess.services import department_contexts
from organizations import menu_layout

from .auth import AdminTokenAuthentication
from .models import Device

logger = logging.getLogger(__name__)

# Rechte, für die es in der App etwas zu verwalten gibt (Bereiche mit Stufen, Ralf 02.11.2026).
# „Termine lesen“ allein macht noch keine Verwaltung in der App.
ADMIN_PERMISSIONS = (
    "todos.view",
    "todos.edit",
    MEMBERS_VIEW,
    MEMBERS_EDIT,
    PHOTOS_EDIT,
    CARDS_EDIT,
    EVENTS_VIEW,
    EVENTS_EDIT,
    FINANCE_VIEW,
    FINANCE_EDIT,
    BILLING_VIEW,
    BILLING_EDIT,
    # Wettbewerbe: Standmodus in der App (konzepte/schiessen-android.md); nur wer Ergebnisse
    # erfassen darf, „lesen“ allein macht keine Verwaltung
    COMPETITIONS_EDIT,
    RESULTS_EDIT,
    # Vorstandsaufgaben unterwegs: Belegungsanfragen freigeben, Versammlung leiten
    # (Beitrittsanträge laufen über members.view/members.edit)
    "bookings.edit",
    "meetings.edit",
    # Kurzmitteilung aus der App senden: geht nur mit freigeschalteter Verwaltung
    CIRCULARS_EDIT,
    # Mitarbeitende nachsehen (Modul ``staff``); macht allein noch keine Verwaltung in der App
    ROLES_VIEW,
    ROLES_EDIT,
    # Geschäftspartner und Fristenkalender nachsehen; auch sie machen allein noch keine
    # Verwaltung in der App
    PARTNERS_VIEW,
    PARTNERS_EDIT,
    "obligations.view",
    "obligations.edit",
)
# Untereinheiten (Rollen nur dort, z. B. Zugführung): Pfad /api/app/v1/admin/d/<Untereinheit>/
DEPT_ADMIN_PERMISSIONS = (
    "todos.view",
    "todos.edit",
    MEMBERS_VIEW,
    MEMBERS_EDIT,
    EVENTS_VIEW,
    EVENTS_EDIT,
    "bookings.edit",
    "meetings.edit",
    CIRCULARS_EDIT,
)
# Bereiche, die es in der App nur zum Nachsehen gibt: Sie kommen zu einer Verwaltung dazu
LOOKUP_ONLY = {
    ROLES_VIEW,
    ROLES_EDIT,
    PARTNERS_VIEW,
    PARTNERS_EDIT,
    "obligations.view",
    "obligations.edit",
}
ONLY_READING = {EVENTS_VIEW, *LOOKUP_ONLY}
# Freischalten: höchstens 5 Versuche je Gerät in 15 Minuten
UNLOCK_LIMIT = (5, 15 * 60)


def admin_units(user) -> list[dict]:
    units = []
    for org, perms in organizations_for(user):
        own = sorted(p for p in perms if p in ADMIN_PERMISSIONS)
        if set(own) - ONLY_READING:
            units.append(
                {
                    "id": org.pk,
                    "name": org.name,
                    "type": org.type,
                    "permissions": own,
                    # Rechte als Bereiche mit Stufen (neue Codes gelten)
                    "stufen": True,
                    # Eingeschaltete Module (neu, z. B. Bereich „Wettbewerbe“ nur mit Modul)
                    "modules": sorted(active_modules(org)),
                    # Neu: Hauptmenüpunkte der Einheit mit ihren Menüpunkten (Menü frei
                    # anordnen); die Apps gruppieren ihre Verwaltung danach, ältere lesen es nicht
                    "menu_groups": menu_layout.groups(org, lang=getattr(user, "language", "de")),
                }
            )
    return sorted(units, key=lambda u: u["name"].lower())


def admin_rights_paused(user) -> bool:
    """Ruhen Verwaltungsrechte, weil der zweite Faktor fehlt (UI-/UX-Audit 17.12. S4)? Dann
    nennt die App diesen Grund, statt „nicht verfügbar“ zu melden."""
    if getattr(user, "mfa_required_by", None) is None:
        return False
    return any(
        paused_permissions(user, org, perms) & (set(ADMIN_PERMISSIONS) - LOOKUP_ONLY)
        for org, perms in organizations_for(user)
    )


def admin_departments(user) -> list[dict]:
    """Untereinheiten, in denen der Benutzer über eine Rolle dort etwas verwalten darf."""

    rows = []
    for ctx in department_contexts(user).values():
        own = sorted(p for p in ctx.permissions if p in DEPT_ADMIN_PERMISSIONS)
        if set(own) - ONLY_READING:
            rows.append(
                {
                    "id": ctx.department.pk,
                    "name": ctx.department.display_name or ctx.department.name,
                    "club_id": ctx.club.pk,
                    "club_name": ctx.club.name,
                    "events": module_on(ctx.club, "events"),
                    # Neu: Module des Vereins (Belegung, Versammlungen in der Untereinheit)
                    "modules": sorted(active_modules(ctx.club)),
                    "permissions": own,
                    "stufen": True,
                }
            )
    return sorted(rows, key=lambda d: d["name"].lower())


def has_totp(user) -> bool:
    return Authenticator.objects.filter(user=user, type=Authenticator.Type.TOTP).exists()


def admin_state(device: Device) -> dict:
    active = device.admin_active
    return {
        "unlocked": active,
        "until": device.admin_until if active else None,
        # Härtung H7: Anfragen müssen unterschrieben sein
        "signed": active and bool(device.admin_key),
    }


class UnlockSerializer(serializers.Serializer):
    # Entweder Passwort + Code oder ein Passkey (Aufgabe aus passkey/begin/, docs/app.md)
    password = serializers.CharField(
        max_length=200, trim_whitespace=False, required=False, allow_blank=True, default=""
    )
    code = serializers.CharField(max_length=20, required=False, allow_blank=True, default="")
    passkey_challenge_id = serializers.CharField(
        max_length=100, required=False, allow_blank=True, default=""
    )
    passkey_credential = serializers.JSONField(required=False, default=None)
    # iOS: über den Browser freischalten (devices/browser_unlock.py)
    browser = serializers.BooleanField(required=False, default=False)
    browser_ticket = serializers.CharField(
        max_length=100, required=False, allow_blank=True, default=""
    )
    # Härtung H7: öffentlicher Teil des Vorstands-Schlüsselpaars (nur nach Entsperren nutzbar)
    admin_key = serializers.CharField(max_length=120, required=False, allow_blank=True, default="")

    def validate_admin_key(self, value):
        from .devicekey import valid_public_key

        if value and not valid_public_key(value):
            raise serializers.ValidationError(gettext("Ungültiger Schlüssel."))
        return value

    # Post-Quanten-Anteil (Android 17, iOS 26): ML-DSA-65 zum Vorstands-Schlüsselpaar
    admin_pq_key = serializers.CharField(
        max_length=2700, required=False, allow_blank=True, default=""
    )

    def validate_admin_pq_key(self, value):
        from .devicekey import valid_pq_key

        if value and not valid_pq_key(value):
            raise serializers.ValidationError(gettext("Ungültiger Schlüssel."))
        return value


class AppAdminAccess:
    """Baustein für Ansichten unter ``/api/app/v1/admin/u/…``: nur mit Vorstandsschlüssel.

    Die Ansichten selbst (Rechte, Prüfungen, Protokoll, Rückgängig) sind dieselben wie im
    Browser; hier kommen nur Anmeldung, Begrenzung und die Herkunft „App (Gerät)“ dazu.
    """

    authentication_classes = [AdminTokenAuthentication]

    def initial(self, request, *args, **kwargs):
        device = request.auth  # meldet an
        if device is not None:
            key = f"app-admin:{device.pk}"
            if too_many(key, 600, 60 * 60):
                raise TooMany(key, "anfragen")
            # Änderungspaket gehört der Person (für Rückgängig), Protokoll nennt das Gerät
            ctx = tracking.active()
            if ctx is not None:
                ctx.user_id = request.user.pk
            self._via = current_via.set(f"App ({device.name})"[:100])
        super().initial(request, *args, **kwargs)

    def finalize_response(self, request, response, *args, **kwargs):
        token = getattr(self, "_via", None)
        if token is not None:
            current_via.reset(token)
            self._via = None
        return super().finalize_response(request, response, *args, **kwargs)


class AdminScopedMixin(AppAdminAccess, OrgScopedMixin):
    """Ansicht der Verwaltung in der App: nur mit Vorstandsschlüssel, Rechte wie im Browser."""

    permission_classes = [IsAuthenticated]


def for_app(view_cls: type, read_only: bool = False) -> type:
    """Browser-Ansicht für die Verwaltung in der App (gleiche Logik, Vorstandsschlüssel).

    ``read_only``: nur lesen (Auswahllisten wie Mitgliedsarten, Untereinheiten)."""
    attrs = {"__module__": view_cls.__module__, "__doc__": view_cls.__doc__}
    if read_only:
        attrs["http_method_names"] = ["get", "head", "options"]
    return type(f"App{view_cls.__name__}", (AppAdminAccess, view_cls), attrs)
