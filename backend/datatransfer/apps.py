from django.apps import AppConfig


class DatatransferConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "datatransfer"
    verbose_name = "Datenübernahme (JSON-Export und -Import)"

    def ready(self) -> None:
        from peering import spinoff

        spinoff.register_exporter(_export_department)


def _export_department(club, user, unit, *, with_files, extra):
    """Export einer Untereinheit für die Ausgliederung (Verbund)."""
    from .exports import start_export
    from .models import TransferJob

    return start_export(
        club,
        user,
        kind=TransferJob.Kind.DEPARTMENT,
        with_files=with_files,
        department=unit,
        extra=extra,
    )
