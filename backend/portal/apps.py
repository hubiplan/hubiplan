from django.apps import AppConfig


class PortalConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "portal"
    verbose_name = "Zugänge für Mitglieder und Abteilungen"

    def ready(self) -> None:
        from . import datenschutz

        datenschutz.register()
        from . import aufnahme, auskunft, loeschung, open_tasks

        aufnahme.register()
        auskunft.register()
        loeschung.register()
        open_tasks.register()
        from . import signals

        signals.connect()

        from access import elsewhere

        elsewhere.register("portal", signals.access_org_ids)
        elsewhere.register_office_clubs(signals.office_clubs)

        from accounts import member_access

        member_access.register(user_ids=signals.access_user_ids, org_ids=signals.access_org_ids)

        from access import module_gate

        module_gate.register_access_unit(signals.access_unit)

        from organizations import steps

        steps.register("portal.setup_unit_manager", _setup_unit_manager)

        from organizations import facts

        facts.register("portal.open_change_requests", _open_change_requests)


def _setup_unit_manager(club, unit, membership, actor):
    from .unit_manager import setup_unit_manager

    return setup_unit_manager(club, unit, membership, actor)


def _open_change_requests(org) -> int:
    from .models import ChangeRequest

    return ChangeRequest.objects.filter(
        organization=org, status=ChangeRequest.Status.PENDING
    ).count()
