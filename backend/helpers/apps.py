from django.apps import AppConfig


class HelpersConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "helpers"
    verbose_name = "Helferdienste"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
        # Anmeldungen bei tieferen Bereichen (Auskunft, Löschen, offene Aufgaben)
        from . import auskunft, loeschung, open_tasks, ortsangaben, termin, workhours

        auskunft.register()
        ortsangaben.register()
        loeschung.register()
        open_tasks.register()
        termin.register()
        workhours.register()
        # Leitung durch Mitarbeitende: Vorschau und Aufräumen beim Ende einer Beschäftigung
        from . import services

        services.register_leads()
