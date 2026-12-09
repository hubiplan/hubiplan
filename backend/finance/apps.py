from django.apps import AppConfig


class FinanceConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "finance"
    verbose_name = "Kasse"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
        from . import auskunft, open_tasks

        auskunft.register()
        open_tasks.register()
        from organizations import setup_status

        from . import setup

        setup_status.register("finance", setup.points)

        from access import modules

        modules.register_service("fints", _fints_available)
        modules.register_org_flag("donations_enabled", _donations_enabled)

        from organizations import facts, steps

        facts.register("finance.erase_retention", _erase_retention)
        facts.register("finance.has_bookings", _has_bookings)
        facts.register("finance.records_of", _records_of)
        steps.register("finance.release_unit", _release_unit)


def _fints_available() -> bool:
    from .bankweg import fints_available

    return fints_available()


def _donations_enabled(org) -> bool:
    from .donations import is_enabled

    return is_enabled(org)


def _erase_retention(unit):
    from .retention import erase_retention

    return erase_retention(unit)


def _has_bookings(org) -> bool:
    from .models import Booking

    return Booking.objects.filter(organization=org).exists()


def _records_of(unit) -> str:
    from .services import finance_records_of

    return finance_records_of(unit)


def _release_unit(org_id: int) -> None:
    from . import gobd

    gobd.release_unit(org_id)
