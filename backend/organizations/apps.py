from django.apps import AppConfig


class OrganizationsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "organizations"
    verbose_name = "Organisationen"

    def ready(self) -> None:
        from core import orgtree

        from . import for_core

        orgtree.register(node=for_core.node, scope=for_core.scope, platform_id=for_core.platform_id)
