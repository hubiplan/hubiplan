from django.apps import AppConfig


class PortalConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "portal"
    verbose_name = "Zugänge für Mitglieder und Abteilungen"

    def ready(self) -> None:
        from . import signals

        signals.connect()

        from access import elsewhere

        elsewhere.register("portal", signals.access_org_ids)

        from accounts import member_access

        member_access.register(user_ids=signals.access_user_ids, org_ids=signals.access_org_ids)

        from access import module_gate

        module_gate.register_access_unit(signals.access_unit)
