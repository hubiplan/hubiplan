from django.apps import AppConfig


class MemberaccessConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "memberaccess"
    verbose_name = "Mitgliederzugang"

    def ready(self):
        # Was dieser Bereich zur Person speichert, gehört in die Auskunft
        from . import auskunft

        auskunft.register()
