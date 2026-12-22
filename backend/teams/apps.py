from django.apps import AppConfig


class TeamsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "teams"
    verbose_name = "Mannschaften"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
        # Anmeldungen bei tieferen Bereichen (Auskunft, Löschen, Termine „nur Mannschaft“
        # im Kalender des Kaders)
        from . import auskunft, loeschung, matches

        auskunft.register()
        loeschung.register()
        matches.register()
        # Leitung durch Mitarbeitende: Vorschau und Aufräumen beim Ende einer Beschäftigung
        from . import services

        services.register_leads()
