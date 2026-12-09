from django.apps import AppConfig


class ObligationsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "obligations"
    verbose_name = "Fristenkalender"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
        # Offene Aufgaben dieses Bereichs unter „Zu erledigen“
        from . import open_tasks

        open_tasks.register()
