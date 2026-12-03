from django.apps import AppConfig


class PrivacyConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "privacy"
    verbose_name = "Datenschutz-Werkzeuge"

    def ready(self):
        # Offene Aufgaben dieses Bereichs unter „Zu erledigen“
        from . import open_tasks

        open_tasks.register()
