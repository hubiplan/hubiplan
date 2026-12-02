from django.apps import AppConfig


class WebsiteConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "website"
    verbose_name = "Webseite"

    def ready(self):
        from . import auskunft, loeschung, open_tasks, termin

        auskunft.register()
        loeschung.register()
        open_tasks.register()
        termin.register()
        from organizations import facts

        facts.register("website.domain_taken", _domain_taken)
        facts.register("website.published", _published)
        facts.register("website.shows_titles", _shows_titles)


def _domain_taken(host: str) -> bool:
    from .models import WebsiteDomain

    return WebsiteDomain.objects.filter(hostname__iexact=host).exists()


def _published(org) -> bool:
    from .services import module_enabled, website_of

    return module_enabled(org) and website_of(org) is not None


def _shows_titles(org) -> bool:
    from .models import Website

    return Website.objects.filter(organization=org, show_titles=True).exists()
