"""Daten der öffentlichen Webseite: Termine, Anhänge, Anmeldung und veröffentlichte Dokumente."""

from __future__ import annotations

import datetime

from django.core.exceptions import ObjectDoesNotExist
from django.db.models import Q
from django.http import Http404
from django.utils import timezone

from . import event_page
from .public import SiteView

FEE_RULES = "fee_rules"


FOUNDING_DEED = "founding_deed"


# Alles, was unter „Dokumente“ erscheinen kann
DOCUMENT_KINDS = ("statute", FEE_RULES, FOUNDING_DEED)


def _statute_publication(site: SiteView, kind: str = "statute"):
    """Öffentliche Satzung der Seite (oder mit ``kind`` Beitragsordnung/Gründungsurkunde)."""
    from statutes.models import StatutePublication

    # Je Antwort einmal je Art (die Grunddaten fragen Adresse und Vorschau getrennt ab)
    found = site.__dict__.setdefault("_statute_publications", {})
    if kind not in found:
        found[kind] = StatutePublication.objects.filter(
            organization=site.area,
            department=site.org if site.is_unit else None,
            kind=kind,
            is_public=True,
        ).first()
    return found[kind]


EVENT_DAYS_BACK = 30


EVENT_DAYS_AHEAD = 400


def _parent_events(site: SiteView):
    """Öffentliche Termine der Einheiten darüber, soweit sie nach unten freigegeben sind
    (wie im Kalender der Mitglieder): bei einer Untereinheit die der Untereinheiten
    darüber und der Einheit selbst, dazu die der Einheiten über dem Datenbereich
    (z. B. Dachverband)."""
    from events import services as events
    from events.models import Event
    from organizations.models import Organization
    from organizations.tree import UnitTree

    public = Event.objects.filter(visibility=Event.Visibility.PUBLIC, source_stale=False)
    q = Q(pk__in=[])
    if site.is_unit:
        above = UnitTree.of(site.area.pk).ancestors(site.org.pk)[1:]
        q |= Q(organization=site.area, department_id__in=above) & events.down("department")
        q |= Q(organization=site.area, department__isnull=True) & events.down("organization")
    parents = [
        o.pk
        for o in site.area.ancestors()[1:]
        if o.type != Organization.Type.PLATFORM and o.is_active and events.module_on(o)
    ]
    if parents:
        q |= Q(organization_id__in=parents, department__isnull=True) & events.down("organization")
    return public.filter(q)


def _foreign_owner(site: SiteView, event) -> str | None:
    if event.organization_id != site.area.pk:
        return event.organization.name
    if site.is_unit and event.department_id != site.org.pk:
        if event.department_id is None:
            return site.area.name
        if event.department_id not in site.unit_slugs:
            return event.department.name
    return None


def _events(site: SiteView, unit_slug: str | None):
    from events.recurrence import occurrences

    qs = _site_events(site, unit_slug)
    now = timezone.now()
    return occurrences(
        qs.select_related(
            "category",
            "department",
            "organization",
            "registration_setup",
            "performance__kind",
        )
        .prefetch_related("attachments")
        .distinct(),
        now - datetime.timedelta(days=EVENT_DAYS_BACK),
        now + datetime.timedelta(days=EVENT_DAYS_AHEAD),
    )


def _site_events(site: SiteView, unit_slug: str | None):
    """Öffentliche Termine, die diese Webseite zeigt (ohne Zeitraum)."""
    from events.models import Event

    qs = Event.objects.filter(
        organization=site.area, visibility=Event.Visibility.PUBLIC, source_stale=False
    )
    # Eigene Termine: bei einer Untereinheit die mit ihr als Untereinheit
    own = {"department": site.org} if site.is_unit else {"department__isnull": True}
    if unit_slug:
        unit = site.unit_by_slug(unit_slug)
        if unit is None:
            raise Http404
        qs = qs.filter(department=unit)
    elif site.site.include_unit_events:
        qs = qs.filter(**own) | qs.filter(department__in=site.units)
    else:
        qs = qs.filter(**own)
    if not unit_slug and site.site.include_parent_events:
        qs = qs | _parent_events(site)
    return qs


def _performance_kind(event) -> str | None:
    if "music" not in (event.organization.enabled_modules or []):
        return None
    try:
        performance = event.performance
    except ObjectDoesNotExist:
        return None
    kind = performance.kind
    return kind.name if kind and kind.on_website and kind.active else None


def event_entry(site: SiteView, o) -> dict:
    """Ein Einzeltermin wie unter ``events/`` (auch für den hervorgehobenen Termin, G3)."""
    return {
        "id": o.key,
        "title": o.event.title,
        "starts_at": o.starts_at,
        "ends_at": o.ends_at,
        "all_day": o.event.all_day,
        "hide_end_time": o.event.hide_end_time,
        "location": o.event.location,
        "address": o.event.address,
        "description": o.event.description,
        "category": o.event.category.name if o.event.category_id else None,
        # Auftrittsart (Musik, Issue #713), nur wenn die Art auf der Webseite erscheinen soll
        "performance_kind": _performance_kind(o.event),
        "color": o.event.category.color if o.event.category_id else None,
        "unit": site.unit_slugs.get(o.event.department_id),
        # Termin einer Einheit darüber: deren Name, sonst leer
        "owner": _foreign_owner(site, o.event),
        "is_cancelled": o.is_cancelled,
        "note": o.note,
        # Nur einzeln freigegebene Anhänge öffentlicher Termine (Ralf 14.11.2026)
        "attachments": _event_attachments(site, o.event),
        "programme": o.event.programme,
        # Öffentliche Anmeldung (A4): Stand, Preise, Link zum Formular; nie Teilnehmende
        "registration": _event_registration(o.event),
        # Eigene Veranstaltungsseite (A4): Adresse der Textseite, sonst None
        "page": event_page.slugs(site).get(o.event.pk),
    }


def _event_registration(event, full: bool = False) -> dict | None:
    """Kurzfassung der öffentlichen Anmeldung; ``full`` mit Teilnahme- und Abmelderegeln
    (Veranstaltungsseite)."""
    from django.core.exceptions import ObjectDoesNotExist

    from registrations import public as registrations

    try:
        setup = event.registration_setup
    except ObjectDoesNotExist:  # keine Anmeldung am Termin
        return None
    if setup is None or not registrations.public_allowed(setup):
        return None
    return registrations.site_brief(setup, full=full)


def _event_attachments(site: SiteView, event) -> list[dict]:
    from events import attachments

    return [
        {
            "name": attachments.display_name(a),
            "kind": "pdf" if attachments.file_of(a)[2] == "application/pdf" else "image",
            "url": site.url(f"events/attachments/{a.pk}/"),
        }
        for a in attachments.for_website(event)
    ]
