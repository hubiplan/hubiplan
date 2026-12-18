from django.apps import AppConfig


class CompetitionsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "competitions"
    verbose_name = "Wettbewerbe"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
        from . import auskunft, loeschung, ortsangaben, termin

        auskunft.register()
        ortsangaben.register()
        loeschung.register()
        termin.register()
        from . import uebernahme

        uebernahme.register()
        from organizations import facts

        facts.register("competitions.facilities", _facilities)
        from exchange import export

        from .awards import title_summary

        # Spalte „Wettbewerbstitel“ der Mitgliederliste
        export.register_titles(title_summary)


def _facilities() -> set[str]:
    from .targets import FACILITIES

    return set(FACILITIES)
