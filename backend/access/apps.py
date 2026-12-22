from django.apps import AppConfig


class AccessConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "access"
    verbose_name = "Rollen und Rechte"

    def ready(self):
        from django.db.models.signals import post_save

        from .models import RoleAssignment

        post_save.connect(_role_assigned, sender=RoleAssignment, dispatch_uid="alarm-rolle")
        from . import datenschutz

        datenschutz.register()


def _role_assigned(sender, instance, created, **kwargs) -> None:
    """Alarm an den Betreiber bei einem neuen Plattformzugang (core/alarm.py)."""
    from core import alarm
    from organizations.models import Organization

    if not created or instance.user_id is None:
        return
    role = instance.role
    if role.organization.type != Organization.Type.PLATFORM:
        return
    alarm.send_alert(
        "Neuer Plattformzugang",
        [f"Benutzer: {alarm._who(instance.user)}", f"Rolle: {role.name}"],
    )
