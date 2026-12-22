"""Verpflichtung auf Vertraulichkeit (Datenschutzkonzept Stufe 4, Fachfrage F6).

Wer im Verein eine Rolle hat und damit Personendaten sieht, bestätigt einmal, dass er sie nur
für Vereinszwecke nutzt und vertraulich behandelt. Der Verein kann die Verpflichtung je Rolle
abschalten (``PrivacySettings.pledge_off_roles``), etwa für Rollen ohne Zugriff auf
Personendaten. Ändert sich der Text wesentlich, steigt ``TEXT_VERSION``; dann bestätigen alle neu.
"""

from __future__ import annotations

from django.utils import timezone
from django.utils.translation import gettext, gettext_noop

from access import staff
from access.models import Role, RoleAssignment

from .models import ConceptVersion, ConfidentialityPledge, PrivacySettings

TEXT_VERSION = 1
TEXT = gettext_noop(
    "Ich verpflichte mich, personenbezogene Daten, die ich im Rahmen meiner Aufgaben im Verein "
    "sehe oder bearbeite, vertraulich zu behandeln und nur für die Zwecke des Vereins zu "
    "verwenden. Ich gebe sie nicht unbefugt weiter, auch nicht an andere Vereinsmitglieder, "
    "und speichere sie nicht außerhalb der dafür vorgesehenen Wege. Diese Verpflichtung gilt "
    "auch nach dem Ende meiner Tätigkeit fort. Mir ist bekannt, dass Verstöße gegen den "
    "Datenschutz Folgen für mich und für den Verein haben können."
)


def text() -> str:
    return gettext(TEXT)


def _off(org) -> set[int]:
    row = PrivacySettings.objects.filter(organization=org).only("pledge_off_roles").first()
    return {int(x) for x in (row.pledge_off_roles if row else []) if str(x).isdigit()}


def _assignments(org):
    return RoleAssignment.all_objects.active().filter(
        organization=org, user__isnull=False, user__is_active=True
    )


def required_users(org) -> set[int]:
    """Konten, die die Verpflichtung bestätigen müssen: mit mindestens einer gültigen Rolle,
    für die sie nicht abgeschaltet ist, und alle Mitarbeitenden (auch nur mit Leitung)."""

    off = _off(org)
    # Rollen aus einer Beschäftigung (Mitarbeitende) verlangen sie immer; abschaltbar ist sie
    # nur für Ämter (Konzept Mitarbeitende, Ralf 22.12.2026)
    return {
        uid
        for uid, role_id, employment_id in _assignments(org).values_list(
            "user_id", "role_id", "employment_id"
        )
        if role_id not in off or employment_id is not None
    } | staff.active_user_ids(org)


def asked(org) -> bool:
    """Verlangt wird die Verpflichtung erst, wenn die Vertreter das Datenschutzkonzept einmal
    freigegeben haben: Es legt fest, für welche Rollen sie gilt. Vorher erscheint sie weder unter
    „Zu erledigen“ noch als verlangt; freiwillig bestätigen lässt sie sich trotzdem."""

    return ConceptVersion.objects.filter(organization=org).exists()


def confirmed_users(org) -> set[int]:
    return set(
        ConfidentialityPledge.objects.filter(
            organization=org, text_version=TEXT_VERSION
        ).values_list("user_id", flat=True)
    )


def counts(org) -> tuple[int, int]:
    need = required_users(org)
    return len(need & confirmed_users(org)), len(need)


def state(user, org) -> dict:
    pledge = ConfidentialityPledge.objects.filter(organization=org, user=user).first()
    current = pledge if pledge and pledge.text_version == TEXT_VERSION else None
    return {
        "text": text(),
        "required": asked(org) and user.pk in required_users(org),
        "confirmed_at": current.confirmed_at.isoformat() if current else None,
    }


def has_role(user, org) -> bool:
    return _assignments(org).filter(user=user).exists() or user.pk in staff.active_user_ids(org)


def confirm(user, org) -> ConfidentialityPledge:
    pledge, _ = ConfidentialityPledge.objects.update_or_create(
        organization=org,
        user=user,
        defaults={"confirmed_at": timezone.now(), "text_version": TEXT_VERSION},
    )
    return pledge


def roles(org) -> list[dict]:
    """Rollen der Einheit mit dem Schalter „Verpflichtung verlangt“."""

    off = _off(org)
    return [
        {"id": r.pk, "name": r.name, "required": r.pk not in off}
        for r in Role.objects.filter(organization=org, department__isnull=True).order_by(
            "position", "name"
        )
    ]


def register() -> None:
    """Einstellungen › Mitarbeitende zeigt, wer bestätigt hat (``access/staff.py``)."""
    staff.register_pledges(confirmed_users)
