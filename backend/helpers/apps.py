from django.apps import AppConfig


class HelpersConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "helpers"
    verbose_name = "Helferdienste"

    def ready(self):
        # Was dieser Bereich zur Person speichert, gehört in die Auskunft
        from . import auskunft

        auskunft.register()
