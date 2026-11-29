from django.apps import AppConfig


class ChangesConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "changes"
    verbose_name = "Rückgängig und Papierkorb"

    def ready(self):
        from . import tracking

        tracking.connect()

        from organizations import facts

        facts.register("changes.retention_days", _retention_days)


def _retention_days() -> int:
    from .models import RETENTION_DAYS

    return RETENTION_DAYS
