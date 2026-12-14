from django.apps import AppConfig


class OrganizationsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "organizations"
    verbose_name = "Organisationen"

    def ready(self) -> None:
        from core import orgtree

        from . import for_core

        orgtree.register(node=for_core.node, scope=for_core.scope, platform_id=for_core.platform_id)

        from django.db.models.signals import post_delete, post_save

        from . import kette

        # Gespeicherte oder gelöschte Einheit (auch Untereinheit, ein Proxy-Modell): der
        # Speicher der Anfrage gilt nicht mehr
        post_save.connect(kette.vergessen, dispatch_uid="kette_gespeichert")
        post_delete.connect(kette.vergessen, dispatch_uid="kette_geloescht")
