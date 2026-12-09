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
        from billing import verbund as billing_verbund
        from circulars import verbund as circulars_verbund
        from events import anschluesse
        from members import verbund

        from . import register, services, transfers

        billing_verbund.register(
            billing_verbund.Verbund(
                invoice_finalized=packet_invoices.on_finalize,
                invoice_cancelled=packet_invoices.on_cancel,
                invoice_paid_changed=packet_invoices.on_paid_changed,
                counts_for=packet_members.counts_for,
            )
        )
        circulars_verbund.register(
            circulars_verbund.Verbund(
                remote_targets=packet_circulars.remote_targets,
                forward=packet_circulars.forward,
                after_sending=packet_circulars.after_sending,
            )
        )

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
        from access import modules as access_modules

        # Reiter Mitglieder › Änderungen und Wechsel › Wechselanfragen nur mit Dachverband
        access_modules.register_org_flag("transfers_enabled", transfers.transfers_possible)
        from todos import verbund as todos_verbund

        from . import transport

        todos_verbund.register(
            todos_verbund.Verbund(
                accepted=services.accepted,
                enqueue=services.enqueue,
                call=lambda peer, path, data: transport.call(services.keys_of(peer), path, data),
                sync=services.sync,
            )
        )
