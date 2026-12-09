from django.apps import AppConfig


class OidcConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "oidc"
    verbose_name = "Anmeldung für andere Dienste (OpenID Connect)"

    def ready(self) -> None:
        from . import datenschutz

        datenschutz.register()
        from . import auskunft

        auskunft.register()
        from events import video

        from . import nc_talk

        video.register(
            video.Videoraeume(
                available=lambda org: nc_talk.client_for(org) is not None,
                video_of=nc_talk.video_of,
                rooms_for=nc_talk.rooms_for,
                mail_lines=nc_talk.mail_lines,
                create=nc_talk.create,
                room_of=nc_talk.room_of,
                delete=nc_talk.delete,
                error=nc_talk.FilesError,
            )
        )
        from access import elsewhere

        from . import signals

        elsewhere.register("oidc", signals.access_org_ids)
