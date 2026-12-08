"""Fremde Kalender: einbinden, abgleichen, ein- und ausblenden."""

from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import serializers, status
from rest_framework.exceptions import NotFound, PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.mfa import encrypt
from audit.log import diff, snapshot

from . import (
    external,
)
from .data import (
    external_data,
)
from .models import (
    Event,
    EventCategory,
    ExternalCalendar,
)
from .views import (
    OrgCalendarMixin,
)


class ExternalCalendarSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=80)
    kind = serializers.ChoiceField(choices=ExternalCalendar.Kind.choices)
    # Vereinsplaner: Token; iCal: Link. Nur schreiben, nie zurückgeben.
    token = serializers.CharField(max_length=2000, required=False, allow_blank=True)
    secret = serializers.CharField(max_length=500, required=False, allow_blank=True)
    category = serializers.IntegerField(required=False, allow_null=True)
    # „nur Mannschaft“ gibt es nur für Spiele (Modul „Mannschaften“)
    visibility = serializers.ChoiceField(
        choices=[c for c in Event.Visibility.choices if c[0] != Event.Visibility.TEAM],
        required=False,
    )
    share_down = serializers.BooleanField(required=False)
    is_active = serializers.BooleanField(required=False)

    def validate_name(self, value):
        value = value.strip()
        if not value:
            raise serializers.ValidationError(gettext("Bitte einen Namen angeben."))
        return value

    def validate_category(self, value):
        if value is None:
            return None
        cat = EventCategory.objects.filter(organization=self.context["org"], pk=value).first()
        if cat is None:
            raise serializers.ValidationError(gettext("Unbekannte Kategorie."))
        return cat

    def validate(self, attrs):
        kind = attrs.get("kind") or getattr(self.instance, "kind", "")
        token = (attrs.get("token") or "").strip()
        if "token" in attrs:
            attrs["token"] = token
        if kind == ExternalCalendar.Kind.ICAL and token:
            lowered = token.lower()
            if not (lowered.startswith("https://") or lowered.startswith("webcal://")):
                raise serializers.ValidationError(
                    {"token": gettext("Der Link muss mit https:// oder webcal:// beginnen.")}
                )
        if self.instance is None and not token:
            raise serializers.ValidationError(
                {
                    "token": gettext("Bitte das Token angeben.")
                    if kind == ExternalCalendar.Kind.VEREINSPLANER
                    else gettext("Bitte den Link angeben.")
                }
            )
        return attrs

    def apply(self, cal: ExternalCalendar) -> ExternalCalendar:

        data = dict(self.validated_data)
        token = data.pop("token", None)
        secret = data.pop("secret", None)
        for key, value in data.items():
            setattr(cal, key, value)
        if token:
            cal.token = encrypt(token, purpose="kalender")
        if secret is not None:
            cal.secret = encrypt(secret.strip(), purpose="kalender") if secret.strip() else ""
        if cal.kind != ExternalCalendar.Kind.VEREINSPLANER:
            cal.secret = ""
        return cal


class _ExternalMixin:
    def require_org_manage(self) -> None:
        if self.viewer.kind != "org" or not self.viewer.can_manage:
            raise PermissionDenied(gettext("Dafür fehlt dir die Berechtigung."))

    def calendar(self, pk: int) -> ExternalCalendar:
        return get_object_or_404(ExternalCalendar, organization=self.viewer.org, pk=pk)

    def after_change(self, cal: ExternalCalendar, *, new_source: bool = False) -> None:
        """Bestehende Kopien an Kategorie, Sichtbarkeit und Weitergabe anpassen.

        Neue Quelle (anderer Link, anderes Token oder andere Art): Die Kopien der alten
        Quelle gehen zuerst weg. Sonst stünden sie mit der neuen Sichtbarkeit da, bis der
        neue Abruf klappt, und private Termine könnten öffentlich werden
        (Gesamtaudit 10.11. S06)."""
        if new_source:
            cal.events.all().delete()
        cal.events.update(
            category=cal.category, visibility=cal.visibility, share_down=cal.share_down
        )
        if not cal.is_active:
            cal.events.all().delete()


class _ExternalCalendars(_ExternalMixin, APIView):
    """GET: fremde Kalender der Einheit · POST: neuen anlegen (und gleich abrufen)."""

    def get(self, request, **kwargs):
        self.require_org_manage()
        cals = ExternalCalendar.objects.filter(organization=self.viewer.org).select_related(
            "category"
        )
        return Response([external_data(c) for c in cals])

    def post(self, request, **kwargs):
        self.require_org_manage()
        data = ExternalCalendarSerializer(data=request.data, context={"org": self.viewer.org})
        data.is_valid(raise_exception=True)
        with transaction.atomic():
            cal = data.apply(ExternalCalendar(organization=self.viewer.org))
            cal.save()
            self.audit("create", cal, diff({}, snapshot(cal)))
        # Ausgeschaltet angelegt: nichts abrufen (Audit 03.11. GA-F10)
        if cal.is_active:
            external.sync(cal)
            cal.refresh_from_db()
        return Response(external_data(cal), status=201)


class _ExternalCalendarDetail(_ExternalMixin, APIView):
    def patch(self, request, pk: int, **kwargs):
        self.require_org_manage()
        with transaction.atomic():
            cal = self.calendar(pk)
            before = snapshot(cal)
            old_source = external.source_of(cal)
            data = ExternalCalendarSerializer(
                cal, data=request.data, partial=True, context={"org": self.viewer.org}
            )
            data.is_valid(raise_exception=True)
            cal = data.apply(cal)
            cal.save()
            changes = diff(before, snapshot(cal))
            new_source = external.source_of(cal) != old_source
            if new_source:
                changes["Zugang"] = ["alt", "neu"]
            if changes:
                self.audit("update", cal, changes)
            self.after_change(cal, new_source=new_source)
        if cal.is_active and (new_source or "is_active" in data.validated_data):
            external.sync(cal)
            cal.refresh_from_db()
        return Response(external_data(cal))

    @transaction.atomic
    def delete(self, request, pk: int, **kwargs):
        self.require_org_manage()
        cal = self.calendar(pk)
        self.audit("delete", cal, diff(snapshot(cal), {}))
        cal.delete()  # die Kopien gehen mit
        return Response(status=status.HTTP_204_NO_CONTENT)


class _ExternalCalendarSync(_ExternalMixin, APIView):
    """Jetzt abrufen."""

    def post(self, request, pk: int, **kwargs):
        self.require_org_manage()
        cal = self.calendar(pk)
        if not cal.is_active:
            raise serializers.ValidationError(gettext("Der Abruf ist ausgeschaltet."))
        external.sync(cal)
        cal.refresh_from_db()
        return Response(external_data(cal))


class _ExternalCalendarShow(_ExternalMixin, APIView):
    """Einen ausgeblendeten Termin wieder zeigen (beim nächsten Abruf)."""

    def post(self, request, pk: int, **kwargs):
        self.require_org_manage()
        key = str(request.data.get("key") or "")
        with transaction.atomic():
            cal = self.calendar(pk)
            entry = next(
                (h for h in (cal.hidden or []) if isinstance(h, dict) and h.get("key") == key),
                None,
            )
            if entry is None:
                raise NotFound()
            cal.hidden = [h for h in cal.hidden if h is not entry]
            cal.save(update_fields=["hidden"])
            self.audit("update", cal, {"Wieder gezeigt": [entry.get("title") or key, None]})
        if cal.is_active:
            external.sync(cal)
            cal.refresh_from_db()
        return Response(external_data(cal))


class OrgExternalCalendarsView(OrgCalendarMixin, _ExternalCalendars):
    pass


class OrgExternalCalendarDetailView(OrgCalendarMixin, _ExternalCalendarDetail):
    pass


class OrgExternalCalendarSyncView(OrgCalendarMixin, _ExternalCalendarSync):
    pass


class OrgExternalCalendarShowView(OrgCalendarMixin, _ExternalCalendarShow):
    pass
