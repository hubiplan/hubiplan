from django.apps import AppConfig


class PeeringConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "peering"
    verbose_name = "Verbund (Kopplung mit anderen Instanzen)"

    def ready(self):
        from . import auskunft

        auskunft.register()
        # Pakete registrieren sich beim Import
        from . import (  # noqa: F401
            packet_circulars,
            packet_events,
            packet_info,
            packet_invoices,
            packet_members,
            packet_results,
            packet_todos,
            packet_unit,
            packet_unit_members,
            signals,
        )

        signals.connect()
        from events import anschluesse
        from members import verbund

        from . import register, services, transfers

        # Übermittelte Termine der fernen Einheit darüber
        anschluesse.register_remote_parent(services.remote_parent)

        verbund.register(
            verbund.Verbund(
                number_for=register.number_for,
                ask_active_elsewhere=register.ask_active_elsewhere,
                transfer_asked=transfers.ask_from_side,
                transfer_cancelled=transfers.cancelled,
                transfer_decided=transfers.decided,
            )
        )
