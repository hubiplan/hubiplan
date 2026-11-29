from django.apps import AppConfig


class CustomfieldsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "customfields"
    verbose_name = "Zusatzfelder"

    def ready(self):
        from organizations import facts

        facts.register("customfields.in_use", _in_use)


def _in_use(org) -> bool:
    from .models import FieldDefinition

    return FieldDefinition.objects.filter(organization=org, is_archived=False).exists()
