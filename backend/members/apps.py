from django.apps import AppConfig


class MembersConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "members"
    verbose_name = "Mitglieder"

    def ready(self):
        from organizations import setup_status

        from . import setup

        setup_status.register("members", setup.points)
