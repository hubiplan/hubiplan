from django.apps import AppConfig


class OrdersConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "orders"
    verbose_name = "Bestellungen"

    def ready(self):
        # Was dieser Bereich zur Person speichert, gehört in die Auskunft
        from . import auskunft

        auskunft.register()
