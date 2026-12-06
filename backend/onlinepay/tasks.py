from celery import shared_task

from core.tenancy import rls_bypass, tenant_context
from organizations.models import Organization

from . import services
from .models import OnlinePayment


@shared_task
def sync_open() -> int:
    """Offene Bezahlvorgänge aller Einheiten beim Anbieter abgleichen, alte ablaufen lassen.

    Fängt Zahlungen auf, bei denen weder die Rückkehr von der Bezahlseite noch ein Anstoß des
    Anbieters ankam (etwa bei Stripe ohne eingerichteten Webhook)."""
    with rls_bypass():
        orgs = list(
            Organization.objects.filter(
                pk__in=OnlinePayment.objects.filter(status=OnlinePayment.Status.OPEN).values(
                    "organization"
                )
            )
        )
    count = 0
    for org in orgs:
        with tenant_context(org.pk, None):
            count += services.sync_open(org, limit=200)
            services.expire_old(org)
    return count
