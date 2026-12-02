from django.apps import AppConfig


class MemberaccessConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "memberaccess"
    verbose_name = "Mitgliederzugang"

    def ready(self):
        # Anmeldungen bei tieferen Bereichen (Auskunft, Löschen, offene Aufgaben)
        from . import auskunft

        auskunft.register()
