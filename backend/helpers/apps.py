from django.apps import AppConfig


class HelpersConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "helpers"
    verbose_name = "Helferdienste"

    def ready(self):
        # Was dieser Bereich zur Person speichert: Auskunft und Löschen
        from . import auskunft, loeschung

        auskunft.register()
        loeschung.register()
