from django.apps import AppConfig


class FinanceConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "finance"
    verbose_name = "Kasse"

    def ready(self):
        from organizations import setup_status

        from . import setup

        setup_status.register("finance", setup.points)

        from access import modules

        modules.register_service("fints", _fints_available)
        modules.register_org_flag("donations_enabled", _donations_enabled)


def _fints_available() -> bool:
    from .bankweg import fints_available

    return fints_available()


def _donations_enabled(org) -> bool:
    from .donations import is_enabled

    return is_enabled(org)
