from django.apps import AppConfig


class PortalConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "portal"
    verbose_name = "Zugänge für Mitglieder und Abteilungen"

    def ready(self) -> None:
        from . import signals

        signals.connect()

        from access import elsewhere

        elsewhere.register("portal", signals.access_org_ids)
