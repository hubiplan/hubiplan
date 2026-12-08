from django.apps import AppConfig


class TeamsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "teams"
    verbose_name = "Mannschaften"

    def ready(self):
        # Anmeldungen bei tieferen Bereichen (Auskunft, Löschen)
        from . import auskunft, loeschung

        auskunft.register()
        loeschung.register()
        # Termine „nur Mannschaft“ im Kalender des Kaders
        from events.services import register_visibility

        from .matches import visible

        register_visibility(visible)
