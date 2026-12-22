"""Leitung durch Mitarbeitende (docs/mitarbeitende.md, Etappe 3).

Trainingsgruppen, Trainings, Mannschaften, Kurse und Helferschichten nennen ihre Leitung oder
Besetzung entweder als Mitgliedschaft oder als Beschäftigung, nie beides. Wer so eingetragen
ist, führt genau diese Gruppen, ohne eigene Rolle: Die Zuordnung ist das Recht. Mit dem Ende der
Beschäftigung endet auch der Zugriff; die Einträge bleiben als Nachweis (Übungsleiterstunden).

``StaffAccess`` steht in den Ansichten an der Stelle des Zugangs zum Mitgliederbereich
(``memberaccess.PortalAccess``); so gelten für beide dieselben Wege und Prüfungen.
"""

from __future__ import annotations

import datetime
from collections.abc import Callable
from dataclasses import dataclass

from django.db.models import Q
from django.utils import timezone
from django.utils.translation import gettext as _
from rest_framework.exceptions import NotFound, PermissionDenied, ValidationError

from accounts.mfa_policy import gate
from core.tenancy import scope_of, set_rls, user_view
from organizations.models import Organization

from .models import Employment
from .modules import module_on

MODULE = "staff"
# Pseudorecht für die Zwei-Faktor-Pflicht: gilt wie jedes Recht in der Verwaltung
LEAD = "staff.lead"


# Fachmodule melden sich an (``apps.py``): was eine Beschäftigung dort leitet, und was mit ihrem
# Ende aufzuräumen ist. Diese Schicht kennt die Fachmodule nicht.
_LED: list[Callable[[Employment, datetime.date], list[str]]] = []
_CLOSE: list[Callable[[Employment, datetime.date], None]] = []


def register(led, close=None) -> None:
    """``led(employment, day)``: Bezeichnungen, die nach dem Tag noch laufen; ``close`` löst
    Zuordnungen nach dem Tag (künftige Trainings, Schichten)."""
    if led not in _LED:
        _LED.append(led)
    if close is not None and close not in _CLOSE:
        _CLOSE.append(close)


def led_after(employment: Employment, day: datetime.date) -> list[str]:
    return [label for led in _LED for label in led(employment, day)]


def close_after(employment: Employment, day: datetime.date) -> None:
    for close in _CLOSE:
        close(employment, day)


@dataclass(frozen=True)
class StaffAccess:
    """Zugang einer laufenden Beschäftigung zu den eigenen Gruppen."""

    employment: Employment
    membership: None = None
    membership_id: None = None
    contact_person_id: None = None

    @property
    def pk(self) -> str:
        """Kennung für Doppelklick-Sperren; nie gleich der Nummer eines Mitgliederzugangs."""
        return f"staff-{self.employment.pk}"

    @property
    def organization(self) -> Organization:
        return self.employment.organization

    @property
    def organization_id(self) -> int:
        return self.employment.organization_id


def running(day=None) -> Q:
    """Beschäftigungen, die an dem Tag laufen."""
    day = day or timezone.localdate()
    return Q(valid_from__lte=day) & (Q(valid_until__isnull=True) | Q(valid_until__gte=day))


def employments_of(user) -> list[Employment]:
    """Laufende Beschäftigungen des Kontos in Einheiten mit eingeschaltetem Modul."""
    with user_view(user.pk):
        rows = list(
            Employment.objects.filter(running(), user=user)
            .select_related("organization")
            .order_by("pk")
        )
    return [e for e in rows if module_on(e.organization, MODULE)]


def staff_access(user, employment_id, module: str) -> StaffAccess:
    """Zugang der Beschäftigung zum Bereich ``module``; setzt den Zeilenschutz der Einheit."""
    found = next((e for e in employments_of(user) if e.pk == int(employment_id)), None)
    if found is None or not module_on(found.organization, module):
        raise NotFound()
    if not gate(user, {LEAD}):
        raise PermissionDenied(_("Bitte zuerst die Zwei-Faktor-Anmeldung einrichten."))
    set_rls(found.organization_id, user.pk, scope_id=scope_of(found.organization_id))
    return StaffAccess(found)


def holder(access) -> Q:
    """Filter auf Zeilen mit ``membership``/``employment`` für diesen Zugang."""
    if isinstance(access, StaffAccess):
        return Q(employment=access.employment)
    return Q(membership_id=access.membership_id)


def choices(org) -> list[dict]:
    """Mitarbeitende, die sich als Leitung eintragen lassen (leer ohne Modul)."""
    if not module_on(org, MODULE):
        return []
    rows = Employment.objects.filter(running(), organization=org)
    return sorted(
        ({"employment": e.pk, "name": e.name, "activity": e.activity} for e in rows),
        key=lambda r: r["name"].casefold(),
    )


def require(org, raw) -> Employment:
    """Laufende Beschäftigung der Einheit zu einer Eingabe."""
    found = None
    if module_on(org, MODULE) and str(raw).isdigit():
        found = Employment.objects.filter(running(), organization=org, pk=int(raw)).first()
    if found is None:
        raise ValidationError({"employment": _("Bitte eine laufende Beschäftigung wählen.")})
    return found


def staff_mail(employment: Employment) -> str:
    """Adresse für Nachrichten: die Anmeldeadresse des Kontos."""
    user = employment.user
    return user.email.lower() if user is not None and user.is_active and user.email else ""
