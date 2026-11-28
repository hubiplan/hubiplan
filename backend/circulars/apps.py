from django.apps import AppConfig


class CircularsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "circulars"
    verbose_name = "Rundschreiben"

    def ready(self):
        from outbox import rate

        from .services import pending_recipients

        rate.register_pending(pending_recipients)
