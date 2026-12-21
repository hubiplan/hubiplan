"""Kalenderdateien: einzelner Termin und persönliche Kalender-Abos."""

from __future__ import annotations

import datetime

from django.db import transaction
from django.http import Http404, HttpResponse
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework.exceptions import PermissionDenied
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from core.tenancy import rls_bypass
from memberaccess.services import portal_accesses
from members.models import DepartmentMembership, Membership, today

from . import (
    ical,
    services,
)
from .data import (
    board_feed_data,
    feed_data,
)
from .models import (
    Event,
    PersonalCalendar,
)
from .public_views import _content_tag, _imprint_note
from .recurrence import occurrences
from .views import DeptCalendarMixin, OrgCalendarMixin, PortalCalendarMixin

FEED_DAYS_BACK = 30


FEED_DAYS_AHEAD = 400


def _ics_response(body: bytes, filename: str) -> HttpResponse:
    response = HttpResponse(body, content_type="text/calendar; charset=utf-8")
    response["Content-Disposition"] = f'attachment; filename="{filename}"'
    return response


class _EventIcs(APIView):
    """Einzelnen Termin (bzw. die kommenden Termine einer Serie) als Kalenderdatei."""

    def get(self, request, pk: int, **kwargs):
        event = self.visible_event(pk)
        now = timezone.now()
        items = occurrences(
            Event.objects.filter(pk=event.pk).select_related(
                "organization", "department", "category"
            ),
            min(event.starts_at, now - datetime.timedelta(days=FEED_DAYS_BACK)),
            now + datetime.timedelta(days=FEED_DAYS_AHEAD),
        )
        body = ical.calendar(event.title, items, request.get_host().split(":")[0])
        return _ics_response(body, "termin.ics")


def _drop_if_empty(feed: PersonalCalendar) -> None:
    """Ohne Link für Mitglieder und Vorstand braucht es die Zeile nicht mehr."""
    if feed.key_hash is None and feed.board_key_hash is None:
        feed.delete()


class PortalFeedView(PortalCalendarMixin, APIView):
    """Persönliches Kalender-Abo: GET Link · PUT anlegen oder erneuern · DELETE abschalten."""

    def get(self, request, **kwargs):
        feed = PersonalCalendar.objects.filter(access=self.access).first()
        return Response(feed_data(request, feed))

    @transaction.atomic
    def put(self, request, **kwargs):
        key = PersonalCalendar.new_key()
        feed, created = PersonalCalendar.objects.get_or_create(
            access=self.access,
            defaults={"organization": self.viewer.org, "key_hash": PersonalCalendar.hash_key(key)},
        )
        if not created:
            feed.key_hash = PersonalCalendar.hash_key(key)
            feed.save(update_fields=["key_hash"])
        return Response(feed_data(request, feed, key))

    @transaction.atomic
    def delete(self, request, **kwargs):
        feed = PersonalCalendar.objects.filter(access=self.access).first()
        if feed is not None:
            feed.key_hash = None
            feed.save(update_fields=["key_hash"])
            _drop_if_empty(feed)
        return Response(feed_data(request, None))


class PortalBoardFeedView(PortalCalendarMixin, APIView):
    """Vorstands-Abo: eigener Link nur mit den Terminen „nur Vorstand“ der Einheit.

    Nur für Vorstandsmitglieder; GET zeigt mit ``available``, ob es angeboten wird.
    """

    def get(self, request, **kwargs):
        feed = PersonalCalendar.objects.filter(access=self.access).first()
        return Response(board_feed_data(request, feed, self.viewer.sees_board))

    @transaction.atomic
    def put(self, request, **kwargs):
        if not self.viewer.sees_board:
            raise PermissionDenied(gettext("Das Vorstands-Abo gibt es nur für den Vorstand."))
        key = PersonalCalendar.new_key()
        feed, created = PersonalCalendar.objects.get_or_create(
            access=self.access,
            defaults={
                "organization": self.viewer.org,
                "board_key_hash": PersonalCalendar.hash_key(key),
            },
        )
        if not created:
            feed.board_key_hash = PersonalCalendar.hash_key(key)
            feed.save(update_fields=["board_key_hash"])
        return Response(board_feed_data(request, feed, True, key))

    @transaction.atomic
    def delete(self, request, **kwargs):
        feed = PersonalCalendar.objects.filter(access=self.access).first()
        if feed is not None:
            feed.board_key_hash = None
            feed.save(update_fields=["board_key_hash"])
            _drop_if_empty(feed)
        return Response(board_feed_data(request, None, self.viewer.sees_board))


def _feed_owner(feed: PersonalCalendar | None):
    """Zugang und Verein eines Abos, solange es gilt (unter ``rls_bypass``), sonst 404."""

    if feed is None:
        raise Http404
    access = feed.access
    club = access.organization
    # Zugang weg, Mitgliederbereich aus oder Konto gesperrt: keine Termine mehr
    if (
        not access.user.is_active
        or not club.is_active
        or access.pk not in {a.pk for a in portal_accesses(access.user)}
        or not services.module_on(club)
    ):
        raise Http404
    membership = Membership.objects.filter(pk=access.membership_id).first()
    if membership is None or membership.current_period(today()) is None:
        raise Http404
    return access, club


def _feed_response(request, name: str, items, club) -> HttpResponse:
    body = ical.calendar(
        name, items, request.get_host().split(":")[0], description=_imprint_note(club)
    )
    # Wie beim öffentlichen Abo: Kalender-Apps, die oft nachfragen, bekommen ohne Änderung
    # nur 304 ohne Inhalt (Konzept CardDAV/CalDAV C0, 21.12.2026). Das ETag hängt nur am
    # ausgelieferten Inhalt; die Prüfung des Zugangs läuft trotzdem bei jedem Abruf.
    tag = '"' + _content_tag(body) + '"'
    if tag in [t.strip() for t in request.headers.get("If-None-Match", "").split(",")]:
        response = HttpResponse(status=304)
    else:
        response = HttpResponse(body, content_type="text/calendar; charset=utf-8")
        response["Content-Disposition"] = 'inline; filename="termine.ics"'
    response["ETag"] = tag
    response["Cache-Control"] = "private, max-age=300"
    return response


def _feed_window():
    now = timezone.now()
    return (
        now - datetime.timedelta(days=FEED_DAYS_BACK),
        now + datetime.timedelta(days=FEED_DAYS_AHEAD),
    )


_FEED_RELATED = ("access__organization", "access__organization__parent", "access__user")


class PersonalCalendarIcsView(APIView):
    """Persönliches Kalender-Abo ohne Anmeldung (Link mit geheimem Schlüssel)."""

    permission_classes = [AllowAny]
    authentication_classes = []

    def get(self, request, key: str):
        with rls_bypass():
            access, club = _feed_owner(
                PersonalCalendar.objects.select_related(*_FEED_RELATED)
                .filter(key_hash=PersonalCalendar.hash_key(key))
                .first()
            )
            on = today()
            depts = list(
                DepartmentMembership.objects.filter(
                    membership_id=access.membership_id, valid_from__lte=on
                )
                .exclude(valid_until__lt=on)
                .values_list("department_id", flat=True)
            )
            # Ohne Vorstandstermine: dafür gibt es das eigene Vorstands-Abo
            viewer = services.member_viewer(club, depts, access.membership_id)
            items = occurrences(viewer.events(), *_feed_window())
        return _feed_response(request, club.name, items, club)


class BoardCalendarIcsView(APIView):
    """Vorstands-Abo ohne Anmeldung: nur die Termine „nur Vorstand“ der Einheit.

    Die Vorstandsrolle wird bei jedem Abruf geprüft; endet sie, liefert der Link nichts mehr.
    """

    permission_classes = [AllowAny]
    authentication_classes = []

    def get(self, request, key: str):
        with rls_bypass():
            access, club = _feed_owner(
                PersonalCalendar.objects.select_related(*_FEED_RELATED)
                .filter(board_key_hash=PersonalCalendar.hash_key(key))
                .first()
            )
            if not services.is_board(access.user, club):
                raise Http404
            events = Event.objects.filter(
                organization=club,
                department__isnull=True,
                visibility=Event.Visibility.BOARD,
                source_stale=False,
            ).select_related("organization", "department", "category")
            items = occurrences(events, *_feed_window())
        name = gettext("{name} – Vorstand").format(name=club.name)
        return _feed_response(request, name, items, club)


class OrgEventIcsView(OrgCalendarMixin, _EventIcs):
    pass


class DeptEventIcsView(DeptCalendarMixin, _EventIcs):
    pass


class PortalEventIcsView(PortalCalendarMixin, _EventIcs):
    pass
