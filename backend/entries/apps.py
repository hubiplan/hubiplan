from django.apps import AppConfig


class EntriesConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "entries"
    verbose_name = "Meldungen"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
        # Anmeldungen bei tieferen Bereichen (Auskunft, Löschen, offene Aufgaben)
        from . import auskunft, loeschung, open_tasks

        auskunft.register()
        loeschung.register()
        open_tasks.register()
        from competitions import angaben

        # Wettbewerb aus einer Ausschreibung an Untereinheiten
        angaben.register_detail("from_call", _from_internal_call)


def _from_internal_call(competition) -> bool:
    """Gehört der Wettbewerb zu einer Ausschreibung an Untereinheiten?"""
    from .models import Call

    return Call.objects.filter(competition=competition, internal=True).exists()
