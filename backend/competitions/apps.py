from django.apps import AppConfig


class CompetitionsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "competitions"
    verbose_name = "Wettbewerbe"

    def ready(self):
        from . import auskunft, loeschung

        auskunft.register()
        loeschung.register()
        from organizations import facts

        facts.register("competitions.facilities", _facilities)


def _facilities() -> set[str]:
    from .targets import FACILITIES

    return set(FACILITIES)
