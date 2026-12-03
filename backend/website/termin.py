"""Veranstaltungsseite der Webseite am Termin (angemeldet bei ``events/anschluesse.py``)."""

from __future__ import annotations

from events import anschluesse
from events.models import Event

from . import event_page
from .services import website_of


def related(event, viewer, modules: set[str], perms: set[str]) -> dict:
    """Veranstaltungsseite (Anmeldung A4): Textseite der Webseite zu diesem Termin."""
    if not (
        "website" in modules
        and perms & {"webcontent.edit", "website.edit"}
        and viewer.kind == "org"
        and event.visibility == Event.Visibility.PUBLIC
    ):
        return {}
    site = website_of(viewer.org)
    if site is None:
        return {}
    page = event_page.page_for(event, site)
    return {
        "web_page": (
            {"id": page.pk, "title": page.title, "is_published": page.is_published}
            if page
            else None
        )
    }


def register() -> None:
    anschluesse.register_related("website", related)
