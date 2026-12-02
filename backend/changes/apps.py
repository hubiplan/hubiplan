from django.apps import AppConfig


class ChangesConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "changes"
    verbose_name = "Rückgängig und Papierkorb"

    def ready(self):
        from . import tracking

        tracking.connect()

        from . import loeschung

        loeschung.register()

        from organizations import facts

        facts.register("changes.retention_days", _retention_days)

        from audit import undo

        undo.register_lookup(_change_sets)


def _retention_days() -> int:
    from .models import RETENTION_DAYS

    return RETENTION_DAYS


def _change_sets(ids) -> dict:
    from .models import ChangeSet

    return {cs.pk: cs for cs in ChangeSet.objects.filter(pk__in=ids)}
