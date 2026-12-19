from django.apps import AppConfig


class WebsiteConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "website"
    verbose_name = "Webseite"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
        from . import auskunft, loeschung, open_tasks, termin

        auskunft.register()
        loeschung.register()
        open_tasks.register()
        termin.register()
        from . import uebernahme

        uebernahme.register()
        from organizations import facts

        facts.register("website.domain_taken", _domain_taken)
        facts.register("website.published", _published)
        facts.register("website.public_url", _public_url)
        facts.register("website.consent_choices", _consent_choices)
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


def _public_url(org) -> str | None:
    from .models import Website
    from .options import site_url

    site = (
        Website.objects.filter(organization=org, state=Website.State.PUBLIC)
        .prefetch_related("domains")
        .first()
    )
    return site_url(site) if site else None


def _consent_choices() -> list[tuple[str, str]]:
    """Kategorien, für die es eine Einwilligung braucht; was aus berechtigtem Interesse bis zum
    Widerspruch gilt (Name, Würden, Ergebnisse), steht nicht zur Wahl."""
    from .models import PublicationConsent

    return [
        (value, label)
        for value, label in PublicationConsent.Category.choices
        if value not in PublicationConsent.OBJECTION_CATEGORIES
    ]
