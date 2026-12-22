from django.apps import AppConfig


class RegistrationsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "registrations"
    verbose_name = "Anmeldungen"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
        # Anmeldungen bei tieferen Bereichen (Auskunft, Löschen, offene Aufgaben)
        from . import auskunft, loeschung, termin

        auskunft.register()
        loeschung.register()
        termin.register()
        from billing import services as billing_services

        from .services import on_invoice_paid

        billing_services.register_on_paid("registrations", on_invoice_paid)
        # Leitung durch Mitarbeitende: Vorschau und Aufräumen beim Ende einer Beschäftigung
        from . import leading

        leading.register_leads()
