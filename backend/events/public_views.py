"""Öffentlicher Kalender ohne Anmeldung."""

from __future__ import annotations

import datetime
import hashlib

from django.http import Http404, HttpResponse
from django.urls import reverse
from django.utils import timezone
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from core.tenancy import rls_bypass

from . import (
    ical,
    services,
)
from .models import (
    CalendarPublication,
)
from .recurrence import Occurrence, occurrences

PUBLIC_DAYS_BACK = 30


PUBLIC_DAYS_AHEAD = 400


def _public(key: str) -> tuple[CalendarPublication, list[Occurrence]]:
    with rls_bypass():
        pub = (
            CalendarPublication.objects.select_related(
                "organization", "organization__parent", "department"
            )
            .filter(public_key=key, is_public=True)
            .first()
        )
        # Deaktivierte Organisation oder Untereinheit: Abo gesperrt (Audit B-V05)
        if (
            pub is None
            or not pub.organization.is_active
            or (pub.department is not None and not pub.department.is_active)
            or not services.module_on(pub.organization)
        ):
            raise Http404
        viewer = services.Viewer(pub.organization, pub.department, kind="public")
        now = timezone.now()
        items = occurrences(
            viewer.events(),
            now - datetime.timedelta(days=PUBLIC_DAYS_BACK),
            now + datetime.timedelta(days=PUBLIC_DAYS_AHEAD),
        )
    return pub, items


def _cors(response):
    response["Access-Control-Allow-Origin"] = "*"
    response["Cache-Control"] = "public, max-age=300"
    return response


class PublicCalendarView(APIView):
    """Öffentliche Termine als JSON, z. B. für die Vereinswebseite."""

    permission_classes = [AllowAny]
    authentication_classes = []

    def get(self, request, key: str):
        pub, items = _public(key)
        owner = pub.department or pub.organization
        data = {
            "name": owner.name,
            "organization": pub.organization.name,
            "department": pub.department.name if pub.department else None,
            "ics_url": request.build_absolute_uri(reverse("public-calendar-ics", args=[key])),
            "events": [
                {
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
                    "color": o.event.category.color if o.event.category_id else None,
                    "is_cancelled": o.is_cancelled,
                    "note": o.note,
                }
                for o in items
            ],
        }
        return _cors(Response(data))


def _imprint_note(org) -> str:
    from organizations.imprint import page_urls

    return f"Impressum: {page_urls(org)['imprint']}"


class PublicCalendarIcsView(APIView):
    """Öffentliche Termine als Kalender-Abo (iCal)."""

    permission_classes = [AllowAny]
    authentication_classes = []

    def get(self, request, key: str):
        pub, items = _public(key)
        owner = pub.department or pub.organization
        body = ical.calendar(
            owner.name, items, request.get_host().split(":")[0], description=_imprint_note(owner)
        )
        # ETag nur aus dem ausgelieferten, öffentlichen Inhalt (ohne den Zeitstempel DTSTAMP):
        # Kalender-Clients, die alle paar Minuten fragen, bekommen 304 ohne Inhalt (PF-12)
        tag = '"' + _content_tag(body) + '"'
        if tag in [t.strip() for t in request.headers.get("If-None-Match", "").split(",")]:
            response = HttpResponse(status=304)
        else:
            response = HttpResponse(body, content_type="text/calendar; charset=utf-8")
            response["Content-Disposition"] = 'inline; filename="termine.ics"'
        response["ETag"] = tag
        return _cors(response)


def _content_tag(body: bytes | str) -> str:
    if isinstance(body, bytes):
        body = body.decode()
    stable = "\n".join(line for line in body.splitlines() if not line.startswith("DTSTAMP:"))
    return hashlib.sha256(stable.encode()).hexdigest()[:32]
