"""Anfragen und Sofortbuchungen von Mitgliedern im Mitgliederbereich (konzepte/infrastruktur.md,
Schritt 5).

Mitglieder ohne Verwaltungsrecht sehen nur Objekte mit ``booking_rules.portal``, deren
belegte Zeiten (ohne Zweck fremder Buchungen) und ihre eigenen Anfragen. Eine Anfrage
blockiert nichts, bis die Verwaltung sie bestätigt; dann prüft die Datenbank Überschneidungen.

Mit ``booking_rules.portal_instant`` bucht das Mitglied eine freie Zeit sofort (Platz, Bahn,
Halle): Die Buchung ist gleich bestätigt, eine Überschneidung weist die Datenbank ab (409).
Grenzen: Dauer je Buchung (``portal_max_hours``) und kommende Buchungen je Mitglied und Objekt
(``portal_max_open``), damit niemand ein Objekt für sich reserviert.
"""

from __future__ import annotations

import datetime

from django.contrib.auth import get_user_model
from django.db import transaction
from django.db.models import Q
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext as _
from rest_framework import serializers
from rest_framework.exceptions import NotFound, ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from access.modules import active_modules, module_on
from core.tenancy import scope_of, set_rls, user_view
from materials.models import MaterialItem
from memberaccess.access import _portal_access

from . import services
from .models import Booking, BookingSlot
from .rules import rules_of

AREAS = {"material": "material", "facility": "infrastructure"}


def portal_access(user, access_id):

    with user_view(user.pk):
        access = _portal_access(user, access_id)
    set_rls(access.organization_id, user.pk, scope_id=scope_of(access.organization_id))
    if not access.membership.current_period():
        raise NotFound()
    # Ohne Modul „Belegung“ auch keine eigenen Buchungen (Sicherheitsprüfung 29.11.2026, M-06)
    if not module_on(access.organization, "bookings"):
        raise NotFound()
    return access


def portal_items(org):

    modules = active_modules(org)
    if "bookings" not in modules:
        return MaterialItem.objects.none()
    kinds = [kind for kind, module in AREAS.items() if module in modules]
    return MaterialItem.objects.filter(
        organization=org,
        department__isnull=True,
        kind__in=kinds,
        deleted_at__isnull=True,
        booking_rules__enabled=True,
        booking_rules__portal=True,
    ).exclude(condition__in=["defective", "retired"])


def own_data(booking):
    return {
        "id": booking.pk,
        "item": booking.item_id,
        "item_title": booking.item.title,
        "title": booking.title,
        "note": booking.note,
        "starts_at": booking.starts_at,
        "ends_at": booking.ends_at,
        "all_day": booking.all_day,
        "status": booking.status,
        "version": booking.version,
    }


class PortalInput(serializers.Serializer):
    item = serializers.IntegerField(min_value=1)
    title = serializers.CharField(max_length=200)
    note = serializers.CharField(max_length=2000, allow_blank=True, required=False, default="")
    starts_at = serializers.DateTimeField()
    ends_at = serializers.DateTimeField()
    all_day = serializers.BooleanField(required=False, default=False)


def checked_times(item, data, own) -> tuple[datetime.datetime, datetime.datetime, bool]:
    """Zeiten einer Anfrage oder Sofortbuchung prüfen (ganztägig auf Tage gerundet).

    Gibt Beginn, Ende und ob sofort gebucht wird zurück. ``own``: eigene Buchungen des
    Mitglieds (Grenzen für kommende Sofortbuchungen und offene Anfragen)."""
    start, end = data["starts_at"], data["ends_at"]
    if data["all_day"]:
        first = timezone.localtime(start, services.BERLIN).date()
        last = max(timezone.localtime(end, services.BERLIN).date(), first)
        start = datetime.datetime.combine(first, datetime.time(), services.BERLIN)
        end = datetime.datetime.combine(
            last + datetime.timedelta(days=1), datetime.time(), services.BERLIN
        )
    now = timezone.now()
    if end <= start:
        raise ValidationError({"ends_at": _("Das Ende liegt vor dem Beginn.")})
    if end - start > datetime.timedelta(days=60):
        raise ValidationError({"ends_at": _("Eine Buchung dauert höchstens 60 Tage.")})
    if end < now:
        raise ValidationError(
            {"starts_at": _("Vergangene Zeiten kann nur die Verwaltung eintragen.")}
        )
    if start > now + datetime.timedelta(days=rules_of(item)["horizon_days"]):
        raise ValidationError(
            {"starts_at": _("So weit im Voraus ist dieses Objekt nicht buchbar.")}
        )
    rules = rules_of(item)
    instant = bool(rules["portal_instant"])
    if instant:
        hours = rules["portal_max_hours"]
        if hours and end - start > datetime.timedelta(hours=hours):
            message = _("Eine Buchung dauert hier höchstens {n} Stunden.").format(n=hours)
            raise ValidationError({"ends_at": message})
        coming = own.filter(item=item, status=Booking.Status.CONFIRMED, ends_at__gt=now).count()
        if coming >= rules["portal_max_open"]:
            raise ValidationError(
                _(
                    "Du hast für dieses Objekt schon {n} kommende Buchungen. "
                    "Eine neue geht, wenn eine vorbei oder storniert ist."
                ).format(n=coming)
            )
    elif own.filter(status=Booking.Status.REQUESTED).count() >= 20:
        raise ValidationError(_("Du hast schon 20 offene Anfragen."))
    return start, end, instant


class Base(APIView):
    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        self.access = portal_access(request.user, kwargs["access_id"])
        self.org = self.access.organization

    def finalize_response(self, request, response, *args, **kwargs):
        response = super().finalize_response(request, response, *args, **kwargs)
        response["Cache-Control"] = "private, no-store"
        return response

    def own(self):
        # Eigene Anfragen und Buchungen, die die Verwaltung für dieses Mitglied eingetragen hat.
        # Was jemand als Verwaltung für ein anderes Mitglied einträgt, ist nicht seine eigene
        # Buchung (Gesamtaudit 19.11., F-02).
        return Booking.objects.filter(
            Q(booked_by=self.request.user, member__isnull=True)
            | Q(member_id=self.access.membership_id),
            organization=self.org,
            department__isnull=True,
        ).select_related("item")


class ListView(Base):
    def get(self, request, **kwargs):
        field = serializers.DateField()
        start = field.run_validation(
            request.query_params.get("start") or timezone.localdate().isoformat()
        )
        begin = datetime.datetime.combine(start, datetime.time(), services.BERLIN)
        end = begin + datetime.timedelta(days=7)
        items = list(portal_items(self.org).order_by("pk"))
        busy = []
        for slot in (
            BookingSlot.objects.filter(
                resource__in=items, confirmed=True, starts_at__lt=end, ends_at__gt=begin
            )
            .select_related("booking")
            .order_by("starts_at")[:1000]
        ):
            mine = slot.booking.member_id == self.access.membership_id or (
                slot.booking.booked_by_id == request.user.pk and slot.booking.member_id is None
            )
            busy.append(
                {
                    "item": slot.resource_id,
                    "title": slot.booking.title if mine else _("Belegt"),
                    "starts_at": slot.starts_at,
                    "ends_at": slot.ends_at,
                    "all_day": slot.booking.all_day,
                    "own": mine,
                }
            )
        recent = timezone.now() - datetime.timedelta(days=30)
        return Response(
            {
                "items": [
                    {
                        "id": i.pk,
                        "kind": i.kind,
                        "title": i.title,
                        "facility": i.facility_id,
                        "horizon_days": rules_of(i)["horizon_days"],
                        "instant": bool(rules_of(i)["portal_instant"]),
                        "max_hours": rules_of(i)["portal_max_hours"],
                    }
                    for i in items
                ],
                "occurrences": busy,
                "own": [
                    own_data(b)
                    for b in self.own().filter(ends_at__gte=recent).order_by("starts_at")[:100]
                ],
            }
        )

    @transaction.atomic
    def post(self, request, **kwargs):
        form = PortalInput(data=request.data)
        form.is_valid(raise_exception=True)
        data = form.validated_data
        item = portal_items(self.org).filter(pk=data["item"]).first()
        if item is None:
            raise ValidationError({"item": _("Bitte ein Objekt mit Buchungskalender wählen.")})
        # Je Konto nacheinander: Sonst zählen zwei gleichzeitige Anfragen dieselben offenen
        # Buchungen und überschreiten zusammen die Grenze (Sicherheitsprüfung 13.12.2026, L-7)
        get_user_model().objects.select_for_update().filter(pk=request.user.pk).values_list(
            "pk"
        ).first()
        start, end, instant = checked_times(item, data, self.own())
        booking = Booking.objects.create(
            organization=self.org,
            item=item,
            title=data["title"],
            note=data["note"],
            starts_at=start,
            ends_at=end,
            all_day=data["all_day"],
            status=Booking.Status.CONFIRMED if instant else Booking.Status.REQUESTED,
            visibility=Booking.Visibility.MEMBERS,
            booked_by=request.user,
        )
        # Sofortbuchung belegt die Zeit gleich. Ist sie schon belegt, bleibt nichts gespeichert;
        # das Mitglied erfährt nur das, nicht wessen Buchung es ist.
        try:
            with transaction.atomic():
                services.rebuild(booking)
        except services.Conflict:
            transaction.set_rollback(True)
            return Response(
                {"detail": _("Das Objekt ist in dieser Zeit schon belegt.")}, status=409
            )
        booking.item = item
        return Response(own_data(booking), status=201)


class CancelView(Base):
    @transaction.atomic
    def post(self, request, pk, **kwargs):
        booking = get_object_or_404(self.own().select_for_update(of=("self",)), pk=pk)
        if request.data.get("version") != booking.version:
            from .views import expected

            expected(booking, request.data.get("version"))
        if booking.status in (Booking.Status.REQUESTED, Booking.Status.CONFIRMED):
            # Begonnene, ausgegebene oder abgerechnete Buchungen storniert nur die Verwaltung
            # (Sicherheitsprüfung 29.11.2026, M-06)
            if (
                booking.starts_at <= timezone.now()
                or booking.handed_out_at is not None
                or booking.invoice_id is not None
            ):
                raise ValidationError(
                    {
                        "detail": _(
                            "Diese Buchung hat schon begonnen oder ist abgerechnet. "
                            "Bitte wende dich an die Verwaltung."
                        )
                    }
                )
            before = booking.status
            booking.status = Booking.Status.CANCELLED
            booking.version += 1
            booking.save()
            services.rebuild(booking)
            from audit.log import record

            record(
                self.org,
                request.user,
                "update",
                booking,
                {"Status": [before, booking.status]},
                person=self.access.membership.person,
            )
        return Response(own_data(booking))
