from django.apps import AppConfig


class OnlinepayConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "onlinepay"
    verbose_name = "Online-Bezahlung"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
