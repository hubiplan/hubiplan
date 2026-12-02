from django.apps import AppConfig


class ExpensesConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "expenses"
    verbose_name = "Auslagen erstatten"

    def ready(self):
        # Anmeldungen bei tieferen Bereichen (Auskunft, Löschen, offene Aufgaben, Aufbewahrung)
        from . import auskunft, loeschung, open_tasks, retention

        auskunft.register()
        loeschung.register()
        open_tasks.register()
        retention.register()
