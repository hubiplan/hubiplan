"""Zu- und Absagen zu Terminen."""

from __future__ import annotations

from django.db import transaction
from django.http import HttpResponse
from django.utils.translation import gettext
from rest_framework import serializers, status
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from core.listing import page_of
from members.models import Membership

from . import (
    participants,
    rsvp,
)
from .data import (
    event_data,
    response_data,
)
from .models import (
    MAX_GUESTS,
    Event,
    EventResponse,
)
from .views import (
    DeptCalendarMixin,
    OrgCalendarMixin,
    PortalCalendarMixin,
)


class ResponseSerializer(serializers.Serializer):
    status = serializers.ChoiceField(choices=EventResponse.Status.choices)
    guests = serializers.IntegerField(min_value=0, max_value=MAX_GUESTS, default=0)
    # Ohne Angabe (z. B. Knopf in der Benachrichtigung) bleibt die bisherige Bemerkung
    note = serializers.CharField(max_length=200, required=False, allow_blank=True, default=None)


class BoardResponseSerializer(ResponseSerializer):
    membership_id = serializers.IntegerField()


def _response_label(status_: str | None, guests: int = 0) -> str:
    if status_ is None:
        return "keine"
    text = dict(EventResponse.Status.choices)[status_]
    return f"{text} + {guests}" if guests else text


class _ResponsesMixin:
    def scoped_event(self, pk: int) -> tuple[Event, str | int]:
        event = self.visible_event(pk)
        scope = self.viewer.response_scope(event)
        if scope is None:
            raise PermissionDenied(
                gettext("Die Rückmeldungen sieht der Vorstand, der den Termin anlegt.")
            )
        return event, scope

    def lists(self, event: Event, scope):
        return participants.rows(event, None if scope == "all" else scope)

    def membership_in_scope(self, event: Event, scope, membership_id: int) -> Membership:
        members = rsvp.invited(event, sort=False)
        if scope != "all":
            members = members.filter(
                pk__in=rsvp.current_members(event.organization, [scope], sort=False).values("pk")
            )
        membership = members.filter(pk=membership_id).first()
        if membership is None:
            raise serializers.ValidationError(
                {"membership_id": gettext("Dieses Mitglied ist zu dem Termin nicht eingeladen.")}
            )
        return membership


def _response_pages(request, answered: list, open_: list) -> dict:
    """Rückmeldungen und Offene, mit ``?seite=`` seitenweise (Gesamtaudit 15.11., PF-28)."""
    items, page = page_of(request.query_params, answered)
    rest, open_page = page_of(request.query_params, open_)
    data = {
        "items": [r.data() for r in items],
        "open": [
            {"membership_id": r.membership_id, "name": r.name, "departments": r.departments}
            for r in rest
        ],
    }
    if page is not None:
        data["page"] = {**page, "more": page["more"] or open_page["more"]}
    return data


class _Responses(_ResponsesMixin, APIView):
    """GET: Teilnehmerliste · PUT: Rückmeldung für ein Mitglied eintragen (Vorstand)."""

    def get(self, request, pk: int, **kwargs):
        event, scope = self.scoped_event(pk)
        answered, open_ = self.lists(event, scope)
        yes = [r for r in answered if r.response.status == EventResponse.Status.YES]
        maybe = [r for r in answered if r.response.status == EventResponse.Status.MAYBE]
        return Response(
            {
                "event_id": event.pk,
                "scope": "all" if scope == "all" else "department",
                "summary": {
                    "yes": len(yes),
                    "no": len(answered) - len(yes) - len(maybe),
                    "maybe": len(maybe),
                    "guests": sum(r.response.guests for r in yes),
                    "persons": len(yes) + sum(r.response.guests for r in yes),
                    "open": len(open_),
                },
                "capacity": event.rsvp_capacity,
                **_response_pages(request, answered, open_),
            }
        )

    @transaction.atomic
    def put(self, request, pk: int, **kwargs):
        _lock_event(pk)
        event, scope = self.scoped_event(pk)
        if not event.rsvp_enabled:
            raise serializers.ValidationError(
                gettext("Für diesen Termin sind Zu- und Absagen aus.")
            )
        data = BoardResponseSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        v = data.validated_data
        membership = self.membership_in_scope(event, scope, v["membership_id"])
        # Der Vorstand trägt Bemerkungen immer ein, „Vielleicht“ nur, wenn erlaubt
        rsvp.check_options(event, v["status"], "")
        # Der Vorstand darf nach Anmeldeschluss und über die Höchstzahl hinaus eintragen
        response, before = rsvp.save_response(
            event,
            membership,
            status=v["status"],
            guests=v["guests"],
            note=v["note"],
            source=EventResponse.Source.BOARD,
            user=request.user,
            enforce_capacity=False,
        )
        self.audit(
            "update",
            event,
            {
                f"Rückmeldung {membership.person}": [
                    _response_label(before["status"], before["guests"]) if before else None,
                    _response_label(response.status, response.guests),
                ]
            },
        )
        return Response(response_data(response))


def _lock_event(pk: int) -> None:
    """Termin bis zum Ende der Transaktion sperren: Alle Rückmeldungen (Mitglied und
    Vorstand) zu einem Termin laufen nacheinander und sehen den aktuellen Stand."""
    Event.objects.select_for_update().filter(pk=pk).values_list("pk").first()


class _ResponseDetail(_ResponsesMixin, APIView):
    @transaction.atomic
    def delete(self, request, pk: int, membership_id: int, **kwargs):
        _lock_event(pk)
        event, scope = self.scoped_event(pk)
        # Rückmeldungen inzwischen nicht mehr Eingeladener (z. B. ausgetreten) stehen in
        # der Gesamtliste und zählen mit: Sie müssen sich auch entfernen lassen.
        stale = (
            EventResponse.objects.filter(event=event, membership_id=membership_id)
            .select_related("membership__person")
            .first()
            if scope == "all"
            else None
        )
        if (
            stale is not None
            and not rsvp.invited(event, sort=False).filter(pk=membership_id).exists()
        ):
            membership = stale.membership
        else:
            membership = self.membership_in_scope(event, scope, membership_id)
        response = EventResponse.objects.filter(event=event, membership=membership).first()
        if response is not None:
            self.audit(
                "update",
                event,
                {
                    f"Rückmeldung {membership.person}": [
                        _response_label(response.status, response.guests),
                        None,
                    ]
                },
            )
            response.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class _ResponseExport(_ResponsesMixin, APIView):
    """Teilnehmerliste als Excel (``type=xlsx``) oder PDF (``type=pdf``)."""

    def get(self, request, pk: int, **kwargs):
        event, scope = self.scoped_event(pk)
        answered, open_ = self.lists(event, scope)
        name = "".join(c if c.isalnum() else "-" for c in event.title)[:40].strip("-")
        if request.query_params.get("type") == "xlsx":
            content = participants.xlsx(event, answered, open_)
            response = HttpResponse(
                content,
                content_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            )
            response["Content-Disposition"] = f'attachment; filename="Teilnehmer-{name}.xlsx"'
            return response
        org = self.viewer.org
        chain = (
            [self.viewer.department, *org.ancestors()]
            if self.viewer.department
            else list(org.ancestors())
        )
        content = participants.pdf(event, chain, answered, open_)
        response = HttpResponse(content, content_type="application/pdf")
        response["Content-Disposition"] = f'inline; filename="Teilnehmer-{name}.pdf"'
        return response


class _MyResponse(APIView):
    """Mitgliederbereich: PUT zu- oder absagen · DELETE Rückmeldung zurücknehmen."""

    def _event(self, pk: int) -> Event:
        event = self.visible_event(pk)
        allowed, reason = rsvp.member_can_respond(event)
        if not allowed:
            fallback = gettext("Für diesen Termin gibt es keine Rückmeldung.")
            raise serializers.ValidationError(gettext(reason) if reason else fallback)
        if not rsvp.is_invited(event, self.viewer.membership_id):
            raise PermissionDenied(gettext("Zu diesem Termin sind Sie nicht eingeladen."))
        return event

    @transaction.atomic
    def put(self, request, pk: int, **kwargs):
        # Erst sperren, dann prüfen: Gleichzeitige Zusagen dürfen die Höchstzahl nicht
        # überschreiten, und eine gerade gespeicherte Absage oder Frist gilt schon
        _lock_event(pk)
        event = self._event(pk)
        data = ResponseSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        v = data.validated_data
        membership = Membership.objects.select_related("person").get(pk=self.viewer.membership_id)
        response, before = rsvp.save_response(
            event,
            membership,
            status=v["status"],
            guests=v["guests"],
            note=rsvp.check_options(event, v["status"], v["note"]),
            source=EventResponse.Source.MEMBER,
            user=request.user,
        )
        self.audit(
            "update",
            event,
            {
                f"Rückmeldung {membership.person}": [
                    _response_label(before["status"], before["guests"]) if before else None,
                    _response_label(response.status, response.guests),
                ]
            },
        )
        event = self.visible_event(event.pk)
        return Response(event_data(event, self.viewer, self.base_url))

    @transaction.atomic
    def delete(self, request, pk: int, **kwargs):
        _lock_event(pk)
        event = self._event(pk)
        response = EventResponse.objects.filter(
            event=event, membership_id=self.viewer.membership_id
        ).first()
        if response is not None:
            self.audit(
                "update",
                event,
                {
                    f"Rückmeldung {response.membership.person}": [
                        _response_label(response.status, response.guests),
                        None,
                    ]
                },
            )
            response.delete()
        event = self.visible_event(event.pk)
        return Response(event_data(event, self.viewer, self.base_url))


class OrgResponsesView(OrgCalendarMixin, _Responses):
    pass


class OrgResponseDetailView(OrgCalendarMixin, _ResponseDetail):
    pass


class OrgResponseExportView(OrgCalendarMixin, _ResponseExport):
    pass


class DeptResponsesView(DeptCalendarMixin, _Responses):
    pass


class DeptResponseDetailView(DeptCalendarMixin, _ResponseDetail):
    pass


class DeptResponseExportView(DeptCalendarMixin, _ResponseExport):
    pass


class PortalMyResponseView(PortalCalendarMixin, _MyResponse):
    pass
