"""Rückmeldung per Link aus der Mail, ohne Anmeldung (T2).

Jede Mail zu einem Termin mit Zu- und Absagen bekommt je Empfänger einen eigenen
Link. Er gilt nur für diesen Termin und dieses Mitglied und öffnet eine Seite mit
dem Termin, den Anhängen und der Auswahl. Erst „Speichern“ (POST) ändert etwas: Das
bloße Öffnen (Virenscanner im Mailprogramm laden Links vorab) speichert nichts.
"""

from __future__ import annotations

import datetime
import logging

from django.core import signing
from rest_framework import serializers
from rest_framework.response import Response

from core import virenscan
from core.tenancy import rls_bypass
from organizations.addresses import base_url

from . import attachments, rsvp
from .models import MAX_GUESTS, Event, EventResponse

logger = logging.getLogger(__name__)

SALT = "events.rsvp-link"
# Nach dem Termin bleibt die Seite noch so lange lesbar
GRACE = datetime.timedelta(days=14)
RATE = (60, 600)  # 60 Aufrufe je 10 Minuten und IP

# Anhänge direkt in der Mail (wie bei Rundschreiben); größere stehen auf der Seite
MAIL_FILES = 5
MAIL_FILE_SIZE = 10 * 1024 * 1024
MAIL_TOTAL_SIZE = 20 * 1024 * 1024


def token(event_id: int, membership_id: int) -> str:
    return signing.dumps({"e": event_id, "m": membership_id}, salt=SALT, compress=True)


def parse(value: str) -> tuple[int, int] | None:
    try:
        data = signing.loads(value, salt=SALT)
    except signing.BadSignature:
        return None
    if not isinstance(data, dict):
        return None
    e, m = data.get("e"), data.get("m")
    if not isinstance(e, int) or not isinstance(m, int):
        return None
    return e, m


def url(event: Event, membership_id: int) -> str:
    return f"{base_url(event.organization)}/rueckmeldung/{token(event.pk, membership_id)}"


def offers_link(event: Event) -> bool:
    """Lohnt ein Rückmeldelink in der Mail?"""
    return event.rsvp_enabled and not event.is_cancelled and not rsvp.deadline_passed(event)


def mail_attachments(event: Event) -> tuple[list[dict], list[str]]:
    """Anhänge des Termins für den Postausgang und die Namen der nicht mitgeschickten."""

    chosen: list[dict] = []
    skipped: list[str] = []
    total = 0
    for att in event.attachments.all():
        found = attachments.file_of(att)
        if found is None:  # verknüpftes Dokument nicht mehr in der Ablage
            continue
        file, name, content_type, size = found
        too_big = size > MAIL_FILE_SIZE or total + size > MAIL_TOTAL_SIZE
        if len(chosen) >= MAIL_FILES or too_big:
            skipped.append(name)
            continue
        try:
            with rls_bypass():
                virenscan.release_ok(
                    file, name, "Anhang eines Termins", key=f"termin-anhang:{att.pk}"
                )
        except Exception:  # Fund, Scanner fehlt: Datei nicht mitschicken
            logger.warning("Terminanhang %s nicht mitgeschickt", att.pk, exc_info=True)
            skipped.append(name)
            continue
        total += size
        chosen.append(
            {
                "name": name,
                "path": file.name,
                "size": size,
                "content_type": content_type or "application/octet-stream",
            }
        )
    return chosen, skipped


# --- Öffentliche Rückmeldeseite ---


class LinkResponseSerializer(serializers.Serializer):
    status = serializers.ChoiceField(choices=EventResponse.Status.choices)
    guests = serializers.IntegerField(min_value=0, max_value=MAX_GUESTS, default=0)
    note = serializers.CharField(max_length=200, required=False, allow_blank=True, default="")


def _no_store(response: Response) -> Response:
    response["Cache-Control"] = "no-store"
    response["Referrer-Policy"] = "no-referrer"
    response["X-Robots-Tag"] = "noindex, nofollow"
    return response
