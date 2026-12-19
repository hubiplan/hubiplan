from django.apps import AppConfig


class PlacesConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "places"
    verbose_name = "Orte"

    def ready(self):
        from organizations import setup_status

        from . import setup

        setup_status.register("places", setup.points)
        from . import uebernahme

        uebernahme.register()
