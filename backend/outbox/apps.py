from django.apps import AppConfig


class OutboxConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "outbox"
    verbose_name = "Postausgang"

    def ready(self):
        from core import alarm

        alarm.register_sender(_send)


def _send(to, subject, body, **kwargs):
    from .mail import send

    return send(to, subject, body, **kwargs)
