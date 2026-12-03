from django.apps import AppConfig


class OidcConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "oidc"
    verbose_name = "Anmeldung für andere Dienste (OpenID Connect)"

    def ready(self) -> None:
        from . import auskunft

        auskunft.register()
        from access import elsewhere

        from . import signals

        elsewhere.register("oidc", signals.access_org_ids)
