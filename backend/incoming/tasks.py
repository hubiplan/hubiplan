"""Hintergrund-Jobs des Rechnungseingangs.

Die Namen bleiben ``billing.tasks.*`` (Zeitplan und wartende Aufträge älterer Fassungen).
"""

from celery import shared_task

from core.einzeln import einzeln

from . import check, mail


# Java-Prüfung je Eingang bis EINVOICE_VALIDATOR_BACKGROUND_TIMEOUT; je Lauf höchstens 50
@shared_task(
    name="billing.tasks.check_incoming", soft_time_limit=3 * 60 * 60, time_limit=3 * 60 * 60 + 60
)
def check_incoming(org_id: int) -> int:
    """Eingehende E-Rechnungen eines Vereins technisch prüfen (Gesamtaudit 10.11., S05)."""
    return check.check_org(org_id)


@shared_task(
    name="billing.tasks.check_incoming_all",
    soft_time_limit=3 * 60 * 60,
    time_limit=3 * 60 * 60 + 60,
)
@einzeln
def check_incoming_all() -> int:
    """Liegengebliebene Prüfungen nachholen (jede Minute)."""
    return check.check_all()


@shared_task(name="billing.tasks.purge_rejected_incoming")
def purge_rejected_incoming() -> int:
    """Abgelehnte und nicht lesbare Eingangsrechnungen nach 90 Tagen löschen (täglich).

    Löscht auch alte Einträge des Rechnungspostfachs (#374)."""
    count = check.purge_rejected()
    mail.purge_old()
    return count


@shared_task(name="billing.tasks.fetch_incoming_mail", soft_time_limit=9 * 60, time_limit=10 * 60)
def fetch_incoming_mail() -> int:
    """E-Rechnungen aus dem Rechnungspostfach abholen (jede Minute, #374)."""
    return mail.fetch()
