from django.apps import AppConfig


class CoreConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "core"
    verbose_name = "Kern"

    def ready(self) -> None:
        # Registriert den Rollenwechsel (SET ROLE hubiplan_app) für jede neue
        # Datenbankverbindung – in Web-Anfragen, Celery-Jobs und Verwaltungsbefehlen.
        from . import checks, tenancy  # noqa: F401
        from .encrypted_ordering import install

        install()

        # Verschlüsselte Werte nur mit dem Schlüssel des Vereins der Zeile (H-08)
        from .encfields import install_owner_check

        install_owner_check()

        # PDF-Absätze: keine Bilder, nur http(s)-/mailto-Verweise, keine Abrufe
        from .pdfsafe import install as pdf_haerten

        pdf_haerten()

        # Bilder: PostScript (EPS) nie öffnen, sonst ruft Pillow Ghostscript auf
        from .bildsicher import install as bilder_haerten

        bilder_haerten()

        # Alarm-Mails bei neuen Superusern
        from .alarm import connect

        connect()
