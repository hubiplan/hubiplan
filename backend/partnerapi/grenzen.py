"""Grenzen eines API-Zugangs für Personendaten („nur Volljährige“, „nur aktuelle Mitglieder“).

Abruf (``personal.PersonalView``) und Nachrichten (``webhooks``) prüfen dieselben Grenzen.
"""

from __future__ import annotations

import datetime

from django.db.models import Q
from django.utils import timezone

from members.models import Membership

ADULT = 18


def age(birth: datetime.date, on: datetime.date) -> int:
    return on.year - birth.year - ((on.month, on.day) < (birth.month, birth.day))


def adult(person, on: datetime.date) -> bool:
    if person.is_organization:
        return True
    # Ohne Geburtsdatum lässt sich die Volljährigkeit nicht belegen: nicht herausgeben
    return bool(person.birth_date) and age(person.birth_date, on) >= ADULT


def member_in_limits(access, membership_id, *, left: bool = False, known: bool = False) -> bool:
    """Liegt die Mitgliedschaft in den Grenzen des Zugangs? Ein Austritt (``left``) zählt mit
    „nur aktuelle Mitglieder“ nur, wenn der Zugang das Mitglied schon kennt (``known``)
    (Sicherheitsprüfung 13.12.2026, L-1)."""
    if not (access.adults_only or access.only_active):
        return True
    m = (
        Membership.objects.filter(pk=membership_id, purged_at__isnull=True)
        .select_related("person")
        .first()
    )
    if m is None:
        return False
    on = timezone.localdate()
    if access.adults_only and not adult(m.person, on):
        return False
    if access.only_active:
        if left:
            return known
        return m.periods.filter(
            Q(entry_date__lte=on) & (Q(exit_date__isnull=True) | Q(exit_date__gte=on))
        ).exists()
    return True
