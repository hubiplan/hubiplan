from django.apps import AppConfig


class EntriesConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "entries"
    verbose_name = "Meldungen"

    def ready(self):
        # Was dieser Bereich zur Person speichert, gehört in die Auskunft
        from . import auskunft

        auskunft.register()
