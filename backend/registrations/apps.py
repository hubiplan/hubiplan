from django.apps import AppConfig


class RegistrationsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "registrations"
    verbose_name = "Anmeldungen"

    def ready(self):
        # Was dieser Bereich zur Person speichert: Auskunft und Löschen
        from . import auskunft, loeschung

        auskunft.register()
        loeschung.register()
