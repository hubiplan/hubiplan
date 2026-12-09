from django.apps import AppConfig


class McpServerConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "mcpserver"
    verbose_name = "KI-Schnittstelle (MCP)"

    def ready(self) -> None:
        from . import datenschutz

        datenschutz.register()
        from access import elsewhere
        from members import auskunft
        from website import upload_grants

        from . import hooks

        elsewhere.register("mcpserver", hooks.access_org_ids)
        auskunft.register_account_part("ki_assistenten", hooks.account_part)
        upload_grants.register_grant_check(hooks.upload_link_ok)
