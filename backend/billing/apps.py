from django.apps import AppConfig


class BillingConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "billing"
    verbose_name = "Beiträge und Rechnungen"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
        from documents import speicher

        speicher.register_usage("billing", "partners.PartnerDocument")
        from . import (
            auskunft,
            finanzdaten,
            gobd_export,
            kasse,
            loeschung,
            net_assets,
            open_tasks,
            retention,
            sepa_bank,
            setup,
        )

        finanzdaten.register()
        setup.register()
        kasse.register()
        sepa_bank.register()

        auskunft.register()
        gobd_export.register()
        loeschung.register()
        open_tasks.register()
        retention.register()
        net_assets.register()
        from access import modules

        modules.register_store("billing", target=_settings, is_on=_setting_on)
        from . import partner_refs

        partner_refs.register()
        from . import locks

        # Festgeschriebene Rechnungen bleiben beim Rückgängigmachen (changes/tracking.py)
        locks.register()


def _settings(org):
    from .services import settings_for

    return settings_for(org)


def _setting_on(org, field: str) -> bool:
    from .models import BillingSettings

    return BillingSettings.objects.filter(organization=org, **{field: True}).exists()
