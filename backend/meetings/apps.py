from django.apps import AppConfig


class MeetingsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "meetings"
    verbose_name = "Versammlungen"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
        from . import auskunft, open_tasks, termin

        auskunft.register()
        open_tasks.register()
        termin.register()
        from . import uebernahme

        uebernahme.register()
        from django.db.models.signals import post_save

        from .signals import circular_saved

        post_save.connect(
            circular_saved, sender="circulars.Circular", dispatch_uid="meeting_invitation_sent"
        )
