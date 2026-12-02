from django.apps import AppConfig


class ExchangeConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "exchange"
    verbose_name = "Import und Export"

    def ready(self) -> None:
        from . import type_usage

        type_usage.register()
