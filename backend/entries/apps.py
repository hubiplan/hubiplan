from django.apps import AppConfig


class EntriesConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "entries"
    verbose_name = "Meldungen"

    def ready(self):
        # Anmeldungen bei tieferen Bereichen (Auskunft, Löschen, offene Aufgaben)
        from . import auskunft, loeschung, open_tasks

        auskunft.register()
        loeschung.register()
        open_tasks.register()
