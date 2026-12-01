"""Öffentliche Views für die Rückmeldung per Link (Fachlogik: ``rsvp_link.py``)."""

from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import NotFound
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from audit.log import record
from core import virenscan
from core.ratelimit import TooMany, client_ip, too_many
from core.tenancy import rls_bypass
from members.models import Membership
from organizations.imprint import ensure as ensure_imprint

from . import attachments, maps, notify, rsvp
from .models import MAX_GUESTS, Event, EventAttachment, EventResponse
from .rsvp_link import GRACE, RATE, LinkResponseSerializer, _no_store, parse


class _LinkBase(APIView):
    authentication_classes: list = []
    permission_classes = [AllowAny]

    def resolve(self, request, value: str, *, lock: bool = False) -> tuple[Event, Membership]:
        key = f"rsvp-link:{client_ip(request)}"
        if too_many(key, RATE[0], RATE[1]):
            raise TooMany(key, "aufrufe")
        ids = parse(value)
        invalid = gettext("Dieser Link ist ungültig oder abgelaufen.")
        if ids is None:
            raise NotFound(invalid)
        event_id, membership_id = ids
        with rls_bypass():
            if lock:
                Event.objects.select_for_update().filter(pk=event_id).values_list("pk").first()
            event = (
                Event.objects.select_related("organization", "department")
                .filter(pk=event_id)
                .first()
            )
            if (
                event is None
                # Stillgelegte Einheit: ihre Links gelten nicht mehr (01.12.2026, BE-L1)
                or not event.organization.is_active
                or not event.rsvp_enabled
                or event.ends_at + GRACE < timezone.now()
                or not rsvp.is_invited(event, membership_id)
            ):
                raise NotFound(invalid)
            membership = Membership.objects.select_related("person", "organization").get(
                pk=membership_id
            )
        return event, membership

    def data(self, value: str, event: Event, membership: Membership) -> dict:
        with rls_bypass():
            mine = event.responses.filter(membership=membership).first()
            allowed, reason = rsvp.member_can_respond(event)
            s = rsvp.summary(event)
            files = [
                {
                    "id": a.pk,
                    "name": attachments.display_name(a),
                    "size": attachments.file_of(a)[3],
                    "url": f"/api/public/rsvp/{value}/attachments/{a.pk}/",
                }
                for a in attachments.shown(event, can_edit=False)
            ]
            imprint_key = ensure_imprint(event.organization).public_key
        owner = event.department.name if event.department_id else event.organization.name
        return {
            "club": event.organization.name,
            "owner": owner,
            "imprint_key": imprint_key,
            "first_name": membership.person.first_name,
            "event": {
                "title": event.title,
                "starts_at": event.starts_at,
                "ends_at": event.ends_at,
                "all_day": event.all_day,
                "when": notify.when(event),
                "location": event.location,
                "address": event.address,
                "directions": event.directions,
                "map_links": maps.for_event(event),
                "description": event.description,
                "is_cancelled": event.is_cancelled,
                "cancel_note": event.cancel_note if event.is_cancelled else "",
            },
            "attachments": files,
            "rsvp": {
                "deadline": event.rsvp_deadline,
                "capacity": event.rsvp_capacity,
                "free": max(0, event.rsvp_capacity - s.persons) if event.rsvp_capacity else None,
                "guests_allowed": event.rsvp_guests,
                "max_guests": MAX_GUESTS,
                "maybe_allowed": event.rsvp_maybe,
                "note_allowed": event.rsvp_note,
                "note_question": event.rsvp_note_question if event.rsvp_note else "",
                "can_respond": allowed,
                "reason": gettext(reason) if reason else "",
                "mine": (
                    {"status": mine.status, "guests": mine.guests, "note": mine.note}
                    if mine
                    else None
                ),
            },
        }


class PublicRsvpView(_LinkBase):
    """GET: Termin und eigene Rückmeldung · POST: Rückmeldung speichern."""

    def get(self, request, token: str):
        event, membership = self.resolve(request, token)
        return _no_store(Response(self.data(token, event, membership)))

    @transaction.atomic
    def post(self, request, token: str):
        event, membership = self.resolve(request, token, lock=True)
        allowed, reason = rsvp.member_can_respond(event)
        if not allowed:
            fallback = gettext("Für diesen Termin gibt es keine Rückmeldung.")
            raise serializers.ValidationError(gettext(reason) if reason else fallback)
        data = LinkResponseSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        v = data.validated_data
        with rls_bypass():
            note = rsvp.check_options(event, v["status"], v["note"])
            response, before = rsvp.save_response(
                event,
                membership,
                status=v["status"],
                guests=v["guests"],
                note=note,
                source=EventResponse.Source.LINK,
                user=None,
            )
            record(
                event.organization,
                None,
                "update",
                event,
                {
                    f"Rückmeldung {membership.person} (Mail-Link)": [
                        rsvp.response_label(EventResponse(**before)) if before else None,
                        rsvp.response_label(response),
                    ]
                },
            )
        return _no_store(Response(self.data(token, event, membership)))


class PublicRsvpAttachmentView(_LinkBase):
    def get(self, request, token: str, att_id: int):
        event, _ = self.resolve(request, token)
        with rls_bypass():
            att = get_object_or_404(EventAttachment, event=event, pk=att_id)
            found = attachments.file_of(att)
            if found is not None:
                # Geht über einen Link nach außen: vor der Weitergabe prüfen wie beim
                # Mailversand (Sicherheitsprüfung 01.12.2026, BE-M5)
                virenscan.release_ok(
                    found[0], found[1], "Anhang eines Termins", key=f"termin-anhang:{att.pk}"
                )
            # Noch nicht geprüft oder Fund: gesperrt (Gesamtaudit 10.11., Fachfrage 2)
            response = attachments.response(request, att, "private, no-store")
        response["X-Robots-Tag"] = "noindex, nofollow"
        response["Referrer-Policy"] = "no-referrer"
        return response
