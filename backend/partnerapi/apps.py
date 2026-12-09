from django.apps import AppConfig


class PartnerApiConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "partnerapi"
    verbose_name = "API für andere Programme"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
        from . import signals

        signals.connect()
