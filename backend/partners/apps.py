from django.apps import AppConfig


class PartnersConfig(AppConfig):
    """Geschäftspartner: Stammdaten wie Orte, ohne eigenes Modul (Kasse, Rechnungen,
    Rechnungseingang und Musik verweisen darauf)."""

    default_auto_field = "django.db.models.BigAutoField"
    name = "partners"
    verbose_name = "Geschäftspartner"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
