from django.apps import AppConfig


class ExpensesConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "expenses"
    verbose_name = "Auslagen erstatten"

    def ready(self):
        # Anmeldungen bei tieferen Bereichen (Auskunft, Löschen, offene Aufgaben, Aufbewahrung)
        from . import (
            auskunft,
            finanzdaten,
            loeschung,
            net_assets,
            open_tasks,
            retention,
            sepa_bank,
        )

        finanzdaten.register()
        sepa_bank.register()

        auskunft.register()
        loeschung.register()
        open_tasks.register()
        retention.register()
        net_assets.register()
        from finance import services as finance_services

        from .services import booking_cancelled

        # Storno der Auszahlung: Auslage wieder freigegeben (docs/auslagen.md)
        finance_services.register_on_cancelled("expenses", booking_cancelled)
