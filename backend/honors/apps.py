from django.apps import AppConfig


class HonorsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "honors"
    verbose_name = "Würden und Chronik"

    def ready(self):
        # Anmeldungen bei tieferen Bereichen (Auskunft, Löschen, offene Aufgaben)
        from . import auskunft, loeschung

        auskunft.register()
        loeschung.register()
