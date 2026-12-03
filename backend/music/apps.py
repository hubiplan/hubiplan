from django.apps import AppConfig


class MusicConfig(AppConfig):
    name = "music"

    def ready(self):
        from . import auskunft, finance_export, loeschung, retention

        auskunft.register()
        finance_export.register()
        loeschung.register()
        retention.register()
        from billing import partners

        from .models import Performance

        # Auftritte wandern beim Zusammenführen von Geschäftspartnern mit
        partners.register_references((Performance, "customer"))
        from . import locks

        # Auftrittsausgaben bleiben beim Rückgängigmachen (changes/tracking.py)
        locks.register()
