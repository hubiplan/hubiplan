from django.apps import AppConfig


class MusicConfig(AppConfig):
    name = "music"

    def ready(self):
        from . import auskunft, loeschung

        auskunft.register()
        loeschung.register()
        from . import locks

        # Auftrittsausgaben bleiben beim Rückgängigmachen (changes/tracking.py)
        locks.register()
