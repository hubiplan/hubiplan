"""Geschäftsstelle auf der Kontaktseite der Webseite (docs/mitarbeitende.md).

Öffentlich sind eine Funktionsadresse, Telefon und Öffnungszeiten. Namen von Mitarbeitenden
stehen nur dort, wenn ihre Einwilligung eingetragen ist (``Employment.website_consent_on``),
und nur solange die Beschäftigung läuft.
"""

from __future__ import annotations

from django.db.models import Q
from django.utils.translation import gettext

from access.models import Employment
from access.modules import module_on

from .models import Website

RECIPIENT = "geschaeftsstelle"


def name() -> str:
    return gettext("Geschäftsstelle")


def shown(website: Website) -> bool:
    """Eingeschaltet und mit mindestens einer Angabe."""
    return website.office_on and bool(
        website.office_email or website.office_phone.strip() or website.office_hours.strip()
    )


def email(website: Website) -> str:
    """Funktionsadresse, an die das Kontaktformular schickt; leer ohne Geschäftsstelle."""
    return website.office_email if website.office_on else ""


def staff(website: Website, today) -> list[Employment]:
    """Mitarbeitende mit Einwilligung, solange sie beschäftigt sind, nach Name."""
    org = website.organization
    if not shown(website) or not module_on(org, "staff"):
        return []
    rows = Employment.objects.filter(
        organization=org, website_consent_on__isnull=False, valid_from__lte=today
    ).filter(Q(valid_until__isnull=True) | Q(valid_until__gte=today))
    return sorted(rows, key=lambda e: (e.last_name.casefold(), e.first_name.casefold()))
