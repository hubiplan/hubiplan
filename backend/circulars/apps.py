from django.apps import AppConfig


class CircularsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "circulars"
    verbose_name = "Rundschreiben"

    def ready(self):
        from . import auskunft, loeschung, open_tasks

        auskunft.register()
        loeschung.register()
        open_tasks.register()
        from outbox import rate

        from .services import pending_recipients

        rate.register_pending(pending_recipients)
        from registrations import services as registrations

        from .services import send_to_latecomer

        # Spätere Anmeldung: schon verschickte Infoschreiben mitschicken (A5)
        registrations.register_on_registered("circulars", send_to_latecomer)

        from organizations import facts

        facts.register("circulars.address_in_use", _address_in_use)
        facts.register("circulars.local_part", _local_part)


def _address_in_use(local: str) -> bool:
    from .inbound import lists_with

    return lists_with(local).exists()


def _local_part(value: str) -> str:
    from .inbound import plain_local

    return plain_local(value)
