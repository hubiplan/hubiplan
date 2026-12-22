from django.apps import AppConfig


class PrivacyConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "privacy"
    verbose_name = "Datenschutz-Werkzeuge"

    def ready(self):
        # Offene Aufgaben dieses Bereichs unter „Zu erledigen“
        from . import auskunft, open_tasks

        open_tasks.register()
        # Bestätigte Verpflichtung auf Vertraulichkeit gehört zur Auskunft über das Konto
        auskunft.register()
        # Einstellungen › Mitarbeitende zeigt, wer die Verpflichtung bestätigt hat
        from . import vertraulichkeit

        vertraulichkeit.register()
