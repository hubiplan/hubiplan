from django.apps import AppConfig


class FinanceConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "finance"
    verbose_name = "Kasse"

    def ready(self):
        from organizations import setup_status

        from . import setup

        setup_status.register("finance", setup.points)
