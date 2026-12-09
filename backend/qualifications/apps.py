from django.apps import AppConfig


class QualificationsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "qualifications"
    verbose_name = "Qualifikationen"

    def ready(self) -> None:
        from . import datenschutz

        datenschutz.register()
        from . import auskunft, loeschung, open_tasks

        auskunft.register()
        loeschung.register()
        open_tasks.register()
