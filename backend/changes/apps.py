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

        from documents import speicher

        speicher.register_kept_files("changes", _files_in_changes)


def _retention_days() -> int:
    from .models import RETENTION_DAYS

    return RETENTION_DAYS


def _change_sets(ids) -> dict:
    from .models import ChangeSet

    return {cs.pk: cs for cs in ChangeSet.objects.filter(pk__in=ids)}


def _files_in_changes(since) -> set[str]:
    """Dateien der Ablage aus Änderungspaketen, die noch nicht abgelaufen sind."""
    from .models import ChangeRecord

    names = set()
    rows = ChangeRecord.objects.filter(
        model="documents.documentversion", created_at__gte=since
    ).values_list("before", "after")
    for before, after in rows:
        for values in (before, after):
            if isinstance(values, dict) and values.get("file"):
                names.add(values["file"])
    return names
