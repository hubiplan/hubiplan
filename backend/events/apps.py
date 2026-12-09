from django.apps import AppConfig


class EventsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "events"
    verbose_name = "Termine"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
        from . import auskunft, loeschung, open_tasks, ortsangaben

        auskunft.register()
        ortsangaben.register()
        loeschung.register()
        open_tasks.register()
        from organizations import setup_status

        from . import setup, signals  # noqa: F401

        setup_status.register("events", setup.points)
