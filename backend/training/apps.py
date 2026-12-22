from django.apps import AppConfig


class TrainingConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "training"
    verbose_name = "Training und Anwesenheit"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
        # Anmeldungen bei tieferen Bereichen (Auskunft, Löschen, offene Aufgaben)
        from . import auskunft, loeschung

        auskunft.register()
        loeschung.register()
        # Leitung durch Mitarbeitende: Vorschau und Aufräumen beim Ende einer Beschäftigung
        from . import leading

        leading.register_leads()
