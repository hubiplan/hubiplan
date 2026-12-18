"""Grundbegrenzung für Anfragen ohne Anmeldung.

Ansichten, die ohne Anmeldung erreichbar sind (``AllowAny``), begrenzen ihre heiklen Schritte
selbst (``core.ratelimit.too_many``: Anmeldelinks, Anträge, Uploads). Diese Grenze liegt
darunter für alle: Sie ist großzügig und greift nur, wenn eine Adresse in einer Minute weit
mehr Anfragen schickt, als ein Mensch oder ein Kalenderabo je braucht. So hängt der Schutz
nicht davon ab, dass jede neue Ansicht an eine eigene Grenze denkt.

Angemeldete Aufrufe (Sitzung, App-Geräteschlüssel) und Aufrufe aus dem eigenen Container
(Gesundheitsprüfung) zählen nicht. Gezählt wird je Adresse wie überall (``visitor_ip``: über
den Proxy, Besucher der Vereinswebseite einzeln, IPv6 je /64).
"""

from __future__ import annotations

from django.conf import settings
from rest_framework.throttling import BaseThrottle

from .ratelimit import is_local, retry_after, too_many, visitor_ip

FENSTER = 60


def _schluessel(request) -> str:
    return f"grundbegrenzung:{visitor_ip(request)}"


class OffeneAnfragen(BaseThrottle):
    """DRF-Grundbegrenzung (``DEFAULT_THROTTLE_CLASSES``) für Anfragen ohne Anmeldung."""

    def allow_request(self, request, view) -> bool:
        limit = getattr(settings, "OFFENE_ANFRAGEN_JE_MINUTE", 0)
        if limit <= 0 or is_local(request):
            return True
        user = getattr(request, "user", None)
        if user is not None and user.is_authenticated:
            return True
        self._key = _schluessel(request)
        return not too_many(self._key, limit, FENSTER)

    def wait(self) -> float | None:
        key = getattr(self, "_key", None)
        return retry_after(key) if key else None
