from django.apps import AppConfig


class TabsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "tabs"
    verbose_name = "Verzehrkonto"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
        # Anmeldungen bei tieferen Bereichen (Auskunft, Löschen)
        from . import auskunft, loeschung

        auskunft.register()
        loeschung.register()
