"""Vereinssuche der Instanz (``/vereine``, Schnittstelle ``/api/public/vereine/``).

Vereine, Verbände und Untereinheiten erscheinen nur, wenn sie es in den Einstellungen der
Webseite einschalten (``Website.directory_listed``). Gezeigt wird, was ohnehin öffentlich sein
soll: Name, Ort, ein kurzer Text, Angebote, die Webseite (wenn veröffentlicht) und der
Online-Antrag (wenn eingeschaltet). Keine Personen, keine Kontaktdaten aus Mitgliedsakten.

Die Plattform kann die Vereinssuche als Ganzes abschalten (``PlatformSettings.directory_enabled``);
dann nennt sie keine Einheit mehr.

Eine zentrale Stelle gibt es nicht: Jede Instanz hat ihre eigene Liste. Die Schnittstelle ist
offen lesbar (auch von fremden Seiten), damit Verbände oder Portale mehrere Instanzen
zusammenführen können.
"""

from __future__ import annotations

from django.db.models import Q

from admission.prospects import join_url
from core.tenancy import rls_bypass

from .models import Website
from .options import site_url

MAX_ENTRIES = 300
MAX_OFFERS = 12
# Höchstens so viele Suchwörter (jedes sucht in vier Feldern; Sicherheitsprüfung 15.12.2026, N-4)
MAX_WORDS = 5


def enabled() -> bool:
    """Bietet die Plattform die Vereinssuche an (Plattform › Einstellungen)?"""
    from organizations.models import PlatformSettings

    return PlatformSettings.load().directory_enabled


def offers_of(text: str) -> list[str]:
    """„Luftgewehr, Jugend , Bogen“ → ["Luftgewehr", "Jugend", "Bogen"] (ohne Doppelte)."""
    seen: list[str] = []
    for part in (text or "").split(","):
        item = " ".join(part.split())[:40]
        if item and item.casefold() not in {s.casefold() for s in seen}:
            seen.append(item)
    return seen[:MAX_OFFERS]


def entry(website: Website) -> dict:
    org = website.organization
    url = site_url(website) if website.state == Website.State.PUBLIC else None
    return {
        "id": str(org.uuid),
        "name": org.name,
        "type": org.type,
        "postal_code": org.postal_code,
        "city": org.city,
        "text": website.directory_text,
        "offers": offers_of(website.directory_offers),
        "website": url or org.website or "",
        "join_url": join_url(org),
    }


def entries(query: str = "", place: str = "") -> list[dict]:
    """Eingetragene Einheiten, nach Name; ``query`` sucht in Name, Text, Angeboten und Ort,
    ``place`` nach Postleitzahl (Anfang) oder Ort."""
    query = " ".join((query or "").split())[:100]
    place = " ".join((place or "").split())[:60]
    with rls_bypass():
        rows = (
            Website.objects.filter(directory_listed=True, organization__is_active=True)
            .select_related("organization")
            .prefetch_related("domains")
        )
        for word in query.split()[:MAX_WORDS]:
            rows = rows.filter(
                Q(organization__name__icontains=word)
                | Q(directory_text__icontains=word)
                | Q(directory_offers__icontains=word)
                | Q(organization__city__icontains=word)
            )
        if place:
            rows = rows.filter(
                Q(organization__postal_code__startswith=place)
                | Q(organization__city__icontains=place)
            )
        return [entry(w) for w in rows.order_by("organization__name", "pk")[:MAX_ENTRIES]]
