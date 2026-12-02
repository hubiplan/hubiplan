from django.apps import AppConfig


class LetterheadConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "letterhead"
    verbose_name = "Briefvorlage"

    def ready(self):
        from . import auskunft

        auskunft.register()
        from organizations import facts

        facts.register("letterhead.shows_board", _shows_board)


def _shows_board(org) -> bool:
    from .data import owner_of

    return bool(owner_of(org)[1].show_board)
