from django.apps import AppConfig


class MusicConfig(AppConfig):
    name = "music"

    def ready(self):
        from . import auskunft, finance_export, loeschung, retention

        auskunft.register()
        finance_export.register()
        loeschung.register()
        retention.register()
        from partners import services as partners

        from .models import Performance

        # Auftritte wandern beim Zusammenführen von Geschäftspartnern mit
        partners.register_references((Performance, "customer"))
        from . import locks

        # Auftrittsausgaben bleiben beim Rückgängigmachen (changes/tracking.py)
        locks.register()
        from todos import bezuege

        from .custody_reminders import task_link

        # Aufgaben aus der Notenausgabe verlinken zurück
        bezuege.register_field("music_url", task_link)
        from django.utils.translation import gettext_lazy

        from materials import anschluesse

        # Ausgeliehene Musikausstattung: Material bleibt, bis sie zurück ist
        anschluesse.register_lent(
            "music",
            _lent_items,
            gettext_lazy("Bitte die Musikausstattung vor dem Löschen zurücknehmen."),
        )


def _lent_items(items):
    from .models import EquipmentLoan

    return items.filter(
        pk__in=EquipmentLoan.objects.filter(returned_at=None).values("equipment__item_id")
    )
