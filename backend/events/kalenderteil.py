"""Kalenderteil in HUBIplans Einladungen (W1b): „Annehmen/Ablehnen“ im Mailprogramm.

Die Antworten kommen über das Sammelpostfach der Verteiler (Rundschreiben) zurück und
werden dort verarbeitet (``circulars/termin_eingang.py``).
"""

from __future__ import annotations

import datetime

from core.tenancy import rls_bypass
from organizations.addresses import base_url

from . import imip
from .models import Event


def calendar_for(event: Event, membership_id: int | None, address: str, name: str):
    """``(ics, Methode)`` für die Mail an dieses Mitglied oder ``None``.

    Nur bei Terminen mit Zu- und Absage, wenn Antworten ankommen können, nicht für den
    Organisator einer Einladung aus dem Mailprogramm und nicht für Mitglieder mit eigenem
    Kalender-Abo (der Termin stünde sonst doppelt in ihrem Kalender)."""
    from urllib.parse import urlparse

    from . import rsvp_link

    if membership_id is None or not address or event.is_series:
        return None
    if not event.rsvp_enabled or event.organization.type != "club":
        return None
    if not event.is_cancelled and not rsvp_link.offers_link(event):
        return None
    if event.mail_organizer and address.lower() == event.mail_organizer.lower():
        return None
    organizer = imip.reply_address(event.pk, membership_id)
    if not organizer:
        return None
    if _has_feed(membership_id):
        return None
    host = urlparse(base_url(event.organization)).hostname or "hubiplan"
    original = event.starts_at.astimezone(datetime.UTC)
    uid = f"{event.pk}-{original:%Y%m%dT%H%M%SZ}@{host}"
    ics = imip.invitation(event, uid, address, name, organizer)
    return ics, ("CANCEL" if event.is_cancelled else "REQUEST")


def _has_feed(membership_id: int) -> bool:
    from memberaccess.models import PortalAccess

    from .models import PersonalCalendar

    with rls_bypass():
        accesses = PortalAccess.objects.filter(membership_id=membership_id).values("pk")
        return PersonalCalendar.objects.filter(
            access_id__in=accesses, key_hash__isnull=False
        ).exists()
