"""Stundengrenze für alle Massenmails (Gesamtaudit 15.11., PF-09, Fachfrage FF-41).

Bisher hielten nur Rundschreiben ``MAIL_RATE_PER_HOUR`` ein. Termin-Einladungen und
-Erinnerungen an tausende Mitglieder liefen am Postfach-Limit auf und verbrauchten das
Budget der Rundschreiben. Jetzt nehmen auch sie je Mail einen Platz der Stunde; ein Zehntel
bleibt wie bei Rundschreiben für Anmelde- und Sicherheitsmails frei, die nie warten.
Ohne gesetzte Grenze gibt es keine Grenze (wie bisher).
"""

from __future__ import annotations

import datetime
from collections.abc import Callable

from django.conf import settings
from django.db import connection, transaction
from django.utils import timezone

from core.tenancy import rls_bypass

# Anteil der Stunde, der für Anmelde- und Systemmails frei bleibt
RESERVE = 0.1
# Sperrschlüssel für die instanzweite Stundengrenze (Audit 02.11., BP-S02)
LOCK = (0, 410_000_001)

# Zähler anderer Bereiche für Mails, die schon zugesagt, aber noch nicht im Postausgang sind
# (Rundschreiben: beanspruchte Empfänger). Jeder bekommt den Beginn der Stunde.
_pending: list[Callable[[datetime.datetime], int]] = []


def register_pending(counter: Callable[[datetime.datetime], int]) -> None:
    if counter not in _pending:
        _pending.append(counter)


def room(limit: int) -> int:
    """Freie Plätze der Stunde; negativ, wenn schon zu viel beansprucht ist."""
    from .models import OutgoingMail

    since = timezone.now() - datetime.timedelta(hours=1)
    with rls_bypass():
        used = OutgoingMail.objects.filter(created_at__gte=since).count()
        used += sum(counter(since) for counter in _pending)
    return int(limit * (1 - RESERVE)) - used


def take() -> bool:
    """Platz für eine Massenmail in dieser Stunde? Unter derselben Sperre wie Rundschreiben."""
    limit = settings.MAIL_RATE_PER_HOUR
    if not limit:
        return True
    with transaction.atomic():
        with connection.cursor() as cursor:
            cursor.execute("SELECT pg_advisory_xact_lock(%s, %s)", list(LOCK))
        return room(limit) > 0
