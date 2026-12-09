from django.apps import AppConfig

from outbox import push as postausgang


class DevicesConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "devices"
    verbose_name = "Geräte (App)"

    def ready(self) -> None:
        from . import datenschutz

        datenschutz.register()
        from . import auskunft

        auskunft.register()
        from . import auth, signals  # noqa: F401  (auth: OpenAPI-Erweiterungen)

        signals.connect()
        from . import admin_push, push

        admin_push.connect()
        # Fachmodule schicken Push über den Postausgang (outbox/push.py)
        postausgang.register(push, admin_push)
