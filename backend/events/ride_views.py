"""API Fahrgemeinschaften im Mitgliederbereich (Modul „rides“, docs/fahrgemeinschaften.md).

/api/portal/<Zugang>/events/<Termin>/rides/ mit ``date`` (Tag des Termins):
GET Übersicht · POST eigene Fahrt anbieten oder ändern · DELETE eigenes Angebot zurückziehen;
…/rides/<Fahrt>/seat/ POST mitfahren · …/rides/seat/ DELETE nicht mehr mitfahren;
…/rides/search/ POST Mitfahrt suchen · DELETE Gesuch zurücknehmen. Jede Antwort ist die
Übersicht des Tages.
"""

from __future__ import annotations

import datetime

from django.utils.translation import gettext
from drf_spectacular.utils import extend_schema
from rest_framework.exceptions import NotFound, ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from members.models import Membership

from . import rides
from .views import PortalCalendarMixin


class _Base(PortalCalendarMixin, APIView):
    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        self.club = self.access.organization
        if not rides.enabled(self.club):
            raise NotFound(gettext("Fahrgemeinschaften sind nicht eingeschaltet."))

    def _day(self, request) -> datetime.date:
        raw = request.query_params.get("date") or request.data.get("date") or ""
        try:
            return datetime.date.fromisoformat(str(raw))
        except ValueError as exc:
            raise ValidationError({"date": gettext("Bitte den Tag des Termins angeben.")}) from exc

    def _me(self):
        return Membership.objects.select_related("person").get(pk=self.viewer.membership_id)

    def _answer(self, event, day):
        try:
            rides.check_day(self.club, event, day)
            reason = ""
        except ValidationError as exc:
            reason = str(exc.detail[0]) if isinstance(exc.detail, list) else str(exc.detail)
        return Response(
            rides.overview(self.club, event, day, self.viewer.membership_id)
            | {"date": day.isoformat(), "open": not reason, "closed_reason": reason}
        )


class PortalRidesView(_Base):
    @extend_schema(responses=dict)
    def get(self, request, pk: int, **kwargs):
        event = self.visible_event(pk)
        return self._answer(event, self._day(request))

    @extend_schema(request=dict, responses=dict)
    def post(self, request, pk: int, **kwargs):
        event = self.visible_event(pk)
        day = self._day(request)
        rides.offer(self.club, event, day, self._me(), request.data)
        return self._answer(event, day)

    @extend_schema(responses=dict)
    def delete(self, request, pk: int, **kwargs):
        event = self.visible_event(pk)
        day = self._day(request)
        rides.own_ride(self.club, event, day, self._me()).delete()
        return self._answer(event, day)


class PortalRideSeatView(_Base):
    @extend_schema(request=dict, responses=dict)
    def post(self, request, pk: int, ride_id: int, **kwargs):
        event = self.visible_event(pk)
        ride = rides.join(self.club, event, ride_id, self._me())
        return self._answer(event, ride.date)


class PortalRideLeaveView(_Base):
    @extend_schema(responses=dict)
    def delete(self, request, pk: int, **kwargs):
        event = self.visible_event(pk)
        day = self._day(request)
        rides.leave(self.club, event, day, self._me())
        return self._answer(event, day)


class PortalRideSearchView(_Base):
    @extend_schema(request=dict, responses=dict)
    def post(self, request, pk: int, **kwargs):
        event = self.visible_event(pk)
        day = self._day(request)
        rides.search(self.club, event, day, self._me(), request.data)
        return self._answer(event, day)

    @extend_schema(responses=dict)
    def delete(self, request, pk: int, **kwargs):
        event = self.visible_event(pk)
        day = self._day(request)
        rides.stop_search(self.club, event, day, self._me())
        return self._answer(event, day)
