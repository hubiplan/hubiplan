"""Celery-Anwendung für Hintergrund-Jobs (Broker: Redis)."""

import os

from celery import Celery
from celery.signals import task_postrun, task_prerun

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

app = Celery("hubiplan")
app.config_from_object("django.conf:settings", namespace="CELERY")
app.autodiscover_tasks()


def _clean_rls(task=None, **kwargs) -> None:
    """RLS-Kontext vor und nach jedem Job leeren (Sicherheitsprüfung 29.11.2026, H-07).

    Ein Worker nutzt seine Datenbankverbindung für viele Jobs. Ein Job, der den Kontext einer
    Einheit setzt und nicht aufräumt, darf ihn nicht an den nächsten weitergeben. Sofort
    ausgeführte Jobs (Tests, ``CELERY_TASK_ALWAYS_EAGER``) laufen im Kontext des Aufrufers.
    """
    request = getattr(task, "request", None)
    if request is not None and getattr(request, "is_eager", False):
        return
    from core.tenancy import reset_rls

    reset_rls()


task_prerun.connect(_clean_rls, weak=False)
task_postrun.connect(_clean_rls, weak=False)
