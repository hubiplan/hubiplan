"""Proben verwenden den Kalender; Bestände werden bei Ausgabe gesperrt."""

import datetime

from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers

from access.modules import module_on
from audit.log import record
from events import recurrence, services

from .availability import ensure_available, interval
from .models import (
    Musician,
    Rehearsal,
    RehearsalInvitation,
    RehearsalItem,
    RehearsalResponse,
)
from .serializers import ScopedSerializer


def visible_events(view):
    if not module_on(view.org, "events") or "events.view" not in view.org_permissions:
        from events.models import Event

        return Event.objects.none()
    return (
        services.org_viewer(view.request.user, view.org, view.org_permissions)
        .events()
        .filter(organization=view.org, department=None, remote_uid="")
    )


def window():
    now = timezone.now()
    return now - datetime.timedelta(days=14), now + datetime.timedelta(days=90)


def occurrence(event, original):
    if abs((original - timezone.now()).days) > 370:
        raise serializers.ValidationError(
            gettext("Dieser Probentermin gehört nicht zur aktuellen Terminserie.")
        )
    if not recurrence.is_rule_start(event, original):
        raise serializers.ValidationError(
            gettext("Dieser Probentermin gehört nicht zur aktuellen Terminserie.")
        )
    begins = original
    exc = event.exceptions.filter(original_start=original).first() if event.is_series else None
    if exc and exc.starts_at:
        begins = exc.starts_at
    rows = recurrence.occurrences(
        [event], begins - datetime.timedelta(days=2), begins + datetime.timedelta(days=2)
    )
    return next((o for o in rows if o.original_start == original), None)


class RehearsalSerializer(ScopedSerializer):
    title = serializers.CharField(source="event.title", read_only=True)
    remind_days = serializers.IntegerField(min_value=0, max_value=7)

    class Meta:
        model = Rehearsal
        fields = ["id", "event", "title", "focus", "remind_days"]

    def get_fields(self):
        fields = super().get_fields()
        view = self.context.get("view")
        if getattr(view, "org", None):
            fields["event"].queryset = visible_events(view)
        return fields


class RehearsalItemSerializer(ScopedSerializer):
    class Meta:
        model = RehearsalItem
        fields = ["id", "rehearsal", "arrangement", "focus"]


class RehearsalInvitationSerializer(ScopedSerializer):
    class Meta:
        model = RehearsalInvitation
        fields = ["id", "rehearsal", "musician", "active"]


class RehearsalProgramItemInput(serializers.Serializer):
    arrangement = serializers.IntegerField(min_value=1)
    focus = serializers.CharField(max_length=500, allow_blank=True)


class RehearsalProgramInput(serializers.Serializer):
    focus = serializers.CharField(max_length=2000, allow_blank=True)
    items = RehearsalProgramItemInput(many=True, max_length=200)


def save_response(invite, data, user):
    original = serializers.DateTimeField().run_validation(data.get("original_start"))
    status = serializers.ChoiceField(choices=["accepted", "declined"]).run_validation(
        data.get("status")
    )
    o = occurrence(invite.rehearsal.event, original)
    if o is None or o.is_cancelled or o.starts_at <= timezone.now():
        raise serializers.ValidationError(
            gettext("Für diesen Probentermin ist keine Rückmeldung mehr möglich.")
        )
    if status == "accepted":
        musician = Musician.objects.select_for_update().get(pk=invite.musician_id)
        ensure_available(
            musician,
            invite.rehearsal.event,
            *interval(invite.rehearsal.event, o.starts_at, o.ends_at),
        )
    row, _ = RehearsalResponse.objects.update_or_create(
        organization=invite.organization,
        invitation=invite,
        original_start=original,
        defaults={"status": status},
    )
    record(invite.organization, user, "update", row, {"Probenrückmeldung": [None, status]})


def loan_data(row):
    return {
        "id": row.pk,
        "part": row.part_id,
        "musician": row.musician_id,
        "quantity": row.quantity,
        "returned": row.returned,
        "issued_on": row.issued_on,
        "due_on": row.due_on,
        "overdue": row.returned < row.quantity and row.due_on < timezone.localdate(),
        "title": row.part.arrangement.piece.title,
        "instrument": row.part.instrument,
        "register": row.part.register,
        "returns": list(row.returns.values("quantity", "created_at")),
    }
