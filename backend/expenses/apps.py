from django.apps import AppConfig


class ExpensesConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "expenses"
    verbose_name = "Auslagen erstatten"

    def ready(self):
        # Was dieser Bereich zur Person speichert: Auskunft und Löschen
        from . import auskunft, loeschung

        auskunft.register()
        loeschung.register()
