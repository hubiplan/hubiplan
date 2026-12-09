from django.apps import AppConfig

from access import modules as access_modules


class ExpensesConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "expenses"
    verbose_name = "Auslagen erstatten"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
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
        # Zusatzfunktionen Fahrtkosten, Vorschüsse, persönlicher Link (access/modules.py EXTRAS)
        access_modules.register_store("expenses", target=_settings, is_on=_setting_on)


def _settings(org):
    from .services import settings_for

    return settings_for(org)


def _setting_on(org, field: str) -> bool:
    from .models import ExpenseSettings

    row = ExpenseSettings.objects.filter(organization=org).values_list(field, flat=True).first()
    if row is None:
        return bool(ExpenseSettings._meta.get_field(field).default)
    return bool(row)
