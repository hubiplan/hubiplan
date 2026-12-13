"""Hintergrund-Jobs der Mannschaften: Abfrage und Erinnerung zu Spielen, Verbandsabgleich."""

from celery import shared_task

from core.tenancy import rls_bypass

from . import feed, notify


@shared_task
def send_match_notice(match_id: int, kind: str) -> int:
    """Nachricht zu einem Spiel an den Kader (Aufstellung, Verlegung, Absage)."""
    return notify.send(match_id, kind)


@shared_task
def send_poll_notice(poll_id: int, kind: str) -> int:
    """Verfügbarkeitsabfrage oder Erinnerung an den Kader."""
    from . import polls

    return polls.send(poll_id, kind)


@shared_task
def send_match_requests() -> int:
    """Stündlich: fällige Abfragen und Erinnerungen zu Spielen verschicken."""
    return notify.send_due()


@shared_task
def purge_reply_notes() -> int:
    """Täglich: Bemerkungen zu Zu- und Absagen nach Saisonende löschen, Verfügbarkeitsabfragen
    90 Tage nach dem letzten Termin (Datensparsamkeit)."""
    from . import polls
    from .models import MatchReply
    from .services import today

    with rls_bypass():
        notes = (
            MatchReply.objects.filter(match__team__season_end__lt=today())
            .exclude(note="")
            .update(note="")
        )
    return notes + polls.purge()


@shared_task
def sync_feeds() -> int:
    """Alle sechs Stunden: Spielpläne aus den Kalenderlinks der Verbände abrufen."""
    return feed.sync_all()
