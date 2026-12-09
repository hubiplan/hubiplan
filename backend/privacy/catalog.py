"""Vorschläge für das Verzeichnis der Verarbeitungstätigkeiten (Art. 30 Abs. 1 DSGVO).

Je eingeschaltetem Modul eine Tätigkeit mit Zweck, Rechtsgrundlage, Betroffenen, Daten,
Empfängern und Löschfrist. Die Tätigkeiten und angebundenen Dienste beschreiben die Fachmodule
selbst in ihrer ``datenschutz.py`` (Steckbriefe, ``core/datenschutz.py``). Fristen und
Rechtsgrundlagen folgen docs/aufbewahrung.md; wer dort etwas ändert, passt den Steckbrief mit an.
Fristen, die der Betrieb einstellt, stehen als Platzhalter im Text (``{months}`` usw.) und
werden hier mit den eingestellten Werten gefüllt. Ein Vorschlag, keine Rechtsberatung.
"""

from __future__ import annotations

import os

from django.conf import settings
from django.utils.translation import gettext, gettext_noop

from access.modules import active_modules
from core import datenschutz
from core.datenschutz import Activity, Connection
from organizations.models import PlatformSettings


def data(a: Activity, facts: dict | None = None, extra: list[Connection] | None = None) -> dict:
    """Zeile des Verzeichnisses. ``facts``: eingestellte Fristen (``retention_facts``);
    ``extra``: eingeschaltete Dienste dieser Tätigkeit (``datenschutz.active_connections``)."""

    recipients = gettext(a.recipients)
    names = [c.recipient_text() for c in extra or []]
    if names:
        recipients = "; ".join([recipients, *names])
    return {
        "key": a.key,
        "module": a.module,
        "title": gettext(a.title),
        "purpose": gettext(a.purpose),
        "legal_basis": gettext(a.legal_basis),
        "subjects": gettext(a.subjects),
        "categories": gettext(a.categories),
        "recipients": recipients,
        "third_country": datenschutz.third_country_text(extra or []),
        "retention": gettext(a.retention).format(**(facts or retention_facts())),
    }


def retention_facts() -> dict:
    """Fristen, die Plattform und Betrieb einstellen, für die Platzhalter der Löschfristen."""

    return {
        "months": PlatformSettings.load().deletion_period_months,
        "outbox_days": getattr(settings, "OUTBOX_RETENTION_DAYS", 30),
        "backup_days": os.environ.get("BACKUP_KEEP_DAYS", "30"),
    }


DEFAULT_TOMS = gettext_noop(
    "Zugang nur mit persönlichem Konto, Zwei-Faktor-Anmeldung für Funktionsträger; Rechte je "
    "Rolle nach dem Bedarf des Amts; verschlüsselte Übertragung (HTTPS); verschlüsselte "
    "Speicherung besonders schützenswerter Felder; Trennung der Vereine in der Datenbank "
    "(Zeilenschutz); Änderungsprotokoll; tägliche Sicherung; automatische Löschung nach "
    "festen Fristen."
)


def suggestions(org) -> list[Activity]:
    modules = active_modules(org)
    return [a for a in datenschutz.activities() if not a.module or a.module in modules]
