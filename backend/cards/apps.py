from django.apps import AppConfig


class CardsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "cards"
    verbose_name = "Mitgliedsausweise"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
        from . import auskunft

        auskunft.register()
        from access import modules

        modules.register_service("wallet", _wallet_available)


def _wallet_available() -> bool:
    from . import apple, wallet

    return wallet.enabled() or apple.enabled()
