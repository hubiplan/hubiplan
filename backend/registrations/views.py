"""Schnittstelle der Anmeldungen am Termin.

Verwaltung (Verein, Verband): ``/api/orgs/<id>/events/<pk>/registration/…``
Mitgliederbereich und Apps: ``/api/portal/<access>/events/<pk>/registration/…``
"""

from __future__ import annotations

import datetime
import io
from decimal import Decimal

from django.db import transaction
from django.http import HttpResponse
from django.utils import timezone
from django.utils.translation import gettext
from openpyxl import Workbook
from openpyxl.styles import Font
from rest_framework import serializers, status
from rest_framework.exceptions import NotFound, PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from access.catalog import (
    BILLING_EDIT,
    MEMBERS_EDIT,
    MEMBERS_VIEW,
    REGISTRATIONS_EDIT,
    REGISTRATIONS_VIEW,
)
from audit.log import record
from core.versioning import lock_and_check
from events.models import Event
from events.views import OrgCalendarMixin, PortalCalendarMixin
from exchange.export import safe_cell
from members.models import Membership
from organizations.models import Organization

from . import extras as ex
from . import materials, onsite, public, scanning, services, tickets
from .models import (
    MAX_ADDONS,
    MAX_CHOICES,
    MAX_GUARDIANS,
    MAX_PRICES,
    MAX_QUESTIONS,
    MAX_STEPS,
    AddOn,
    AddOnChoice,
    Booking,
    Material,
    Participant,
    PriceOption,
    PriceStep,
    Question,
    Registration,
    RegistrationSetup,
)


def _money(value) -> str:
    return str(value) if value is not None else None


def participant_data(p: Participant, *, full: bool = False) -> dict:
    data = {
        "id": p.pk,
        "name": p.name,
        "membership_id": p.membership_id,
        "price_id": p.price_id,
        "price_name": p.price_name,
        "amount": str(p.amount),
        "status": p.status,
        "bookings": [ex.booking_data(b) for b in p.bookings.all()],
        "answers": p.answers or {},
        "guardians": p.guardians or [],
    }
    if full:
        # Gesundheitsangaben nur für die Verwaltung (F11)
        data["health"] = p.health
        # Einlass vor Ort (A6)
        data["checked_in_at"] = p.checked_in_at
    return data


def _invoice_brief(inv) -> dict | None:
    if inv is None:
        return None
    return {
        "id": inv.pk,
        "number": inv.display_number,
        "status": inv.status,
        "total": str(inv.total),
        "paid": str(inv.paid),
        "due_date": inv.due_date,
    }


def _own_part(reg: Registration, members: set[int]) -> dict:
    """Sicht einer Person, die nur mitangemeldet ist: die eigene Zeile und die der eigenen
    Familie. Alles, was der buchenden Person gehört (andere Teilnehmende, Antworten zur
    Anmeldung, Rechnung, Gesamtbetrag), bleibt weg. Gleiche Felder wie sonst, damit die Apps
    ohne Änderung damit umgehen."""
    own = [p for p in reg.participants.all() if p.membership_id in members]
    return {
        "id": reg.pk,
        "number": reg.display_number,
        "status": reg.status,
        "name": ", ".join(p.name for p in own),
        "total": str(sum((p.amount for p in own), Decimal("0.00"))),
        "paid_state": services.paid_state(reg),
        "created_at": reg.created_at,
        "cancelled_at": reg.cancelled_at,
        "participants": [participant_data(p) for p in own],
        "bookings": [],
        "answers": {},
        "invoice": None,
        "waitlist_position": services.waitlist_position(reg),
        "moved_up_at": reg.moved_up_at,
        "free_cancel_until": None,
        "cancel_fee": "0.00",
        "fee_invoice": None,
        "has_tickets": tickets.has_tickets(reg, members),
        "can_cancel": False,
        "can_substitute": False,
        # Abmelden und Ändern kann nur, wer angemeldet hat
        "booked_by_other": True,
    }


def registration_data(
    reg: Registration,
    *,
    full: bool,
    own_members: set[int] | None = None,
    waitlist: dict[int, int] | None = None,
) -> dict:
    """``own_members``: nur für den Mitgliederbereich. Ist gesetzt, wer die Anmeldung nicht
    selbst gebucht hat, sieht nur die eigenen Zeilen (siehe ``_own_part``).

    ``waitlist``: Wartelistenplätze je Anmeldung, wenn die aufrufende Liste sie schon kennt
    (sonst eine Zählabfrage je wartender Anmeldung)."""
    if own_members is not None:
        return _own_part(reg, own_members)
    inv = reg.invoice
    data = {
        "id": reg.pk,
        "number": reg.display_number,
        "status": reg.status,
        "name": reg.name,
        "total": str(reg.total),
        "paid_state": services.paid_state(reg),
        "created_at": reg.created_at,
        "cancelled_at": reg.cancelled_at,
        "participants": [participant_data(p, full=full) for p in reg.participants.all()],
        "bookings": [ex.booking_data(b) for b in reg.bookings.all() if b.participant_id is None],
        "answers": reg.answers or {},
        "invoice": _invoice_brief(inv),
        "waitlist_position": (
            services.waitlist_position(reg) if waitlist is None else waitlist.get(reg.pk)
        ),
        "moved_up_at": reg.moved_up_at,
        "free_cancel_until": reg.free_cancel_until,
        "cancel_fee": str(reg.cancel_fee),
        "fee_invoice": _invoice_brief(reg.fee_invoice)
        if reg.fee_invoice_id != reg.invoice_id
        else None,
        # Eintrittskarten mit QR-Code (A6)
        "has_tickets": tickets.has_tickets(reg),
    }
    if not full:
        data["can_cancel"] = services.member_may_cancel(reg)
        data["can_substitute"] = services.member_may_substitute(reg)
    if full:
        data.update(
            {
                "membership_id": reg.membership_id,
                "email": reg.email,
                "phone": reg.phone,
                "address": reg.address,
                "note": reg.note,
                "source": reg.source,
                "source_label": reg.get_source_display(),
                "club_id": reg.club_id,
                "cancel_reason": reg.cancel_reason,
                "confirmation_sent_at": reg.confirmation_sent_at,
                "payment_confirmed_at": reg.payment_confirmed_at,
                "health_consent_at": reg.health_consent_at,
            }
        )
    return data


# --- Einrichten (Verwaltung) ---


class StepInput(serializers.Serializer):
    name = serializers.CharField(max_length=60, required=False, allow_blank=True, default="")
    amount = serializers.DecimalField(
        max_digits=10, decimal_places=2, min_value=Decimal(0), max_value=Decimal(100000)
    )
    until_date = serializers.DateField(required=False, allow_null=True, default=None)
    until_count = serializers.IntegerField(
        required=False, allow_null=True, default=None, min_value=1
    )


class PriceInput(serializers.Serializer):
    id = serializers.IntegerField(required=False, allow_null=True)
    name = serializers.CharField(max_length=100)
    name_en = serializers.CharField(max_length=100, required=False, allow_blank=True, default="")
    applies = serializers.ChoiceField(choices=PriceOption.Applies.choices, default="all")
    age_from = serializers.IntegerField(
        required=False, allow_null=True, default=None, min_value=0, max_value=120
    )
    age_to = serializers.IntegerField(
        required=False, allow_null=True, default=None, min_value=0, max_value=120
    )
    capacity = serializers.IntegerField(required=False, allow_null=True, default=None, min_value=1)
    vat_rate = serializers.DecimalField(
        max_digits=4,
        decimal_places=2,
        min_value=Decimal(0),
        max_value=Decimal(99),
        required=False,
        allow_null=True,
        default=None,
    )
    is_active = serializers.BooleanField(default=True)
    steps = StepInput(many=True)

    def validate_name(self, value):
        value = value.strip()
        if not value:
            raise serializers.ValidationError(gettext("Bitte einen Namen angeben."))
        return value

    def validate(self, attrs):
        steps = attrs["steps"]
        if not steps:
            raise serializers.ValidationError(gettext("Jeder Tarif braucht einen Preis."))
        if len(steps) > MAX_STEPS:
            raise serializers.ValidationError(
                gettext("Höchstens {n} Preisstufen je Tarif.").format(n=MAX_STEPS)
            )
        last = steps[-1]
        if last["until_date"] is not None or last["until_count"] is not None:
            raise serializers.ValidationError(
                gettext(
                    "Die letzte Preisstufe gilt bis zum Anmeldeschluss; bitte dort kein Datum "
                    "und keine Platzzahl angeben."
                )
            )
        dates = [s["until_date"] for s in steps if s["until_date"] is not None]
        if dates != sorted(dates):
            raise serializers.ValidationError(
                gettext("Die Preisstufen müssen nach ihrem Datum aufeinander folgen.")
            )
        if (
            attrs.get("age_from") is not None
            and attrs.get("age_to") is not None
            and attrs["age_from"] > attrs["age_to"]
        ):
            raise serializers.ValidationError(gettext("Das Alter „von“ ist größer als „bis“."))
        return attrs


class ChoiceInput(serializers.Serializer):
    id = serializers.IntegerField(required=False, allow_null=True)
    name = serializers.CharField(max_length=100)
    name_en = serializers.CharField(max_length=100, required=False, allow_blank=True, default="")
    amount = serializers.DecimalField(
        max_digits=10, decimal_places=2, min_value=Decimal(0), max_value=Decimal(100000)
    )
    vat_rate = serializers.DecimalField(
        max_digits=4,
        decimal_places=2,
        min_value=Decimal(0),
        max_value=Decimal(99),
        required=False,
        allow_null=True,
        default=None,
    )
    capacity = serializers.IntegerField(required=False, allow_null=True, default=None, min_value=1)
    is_active = serializers.BooleanField(default=True)


class AddOnInput(serializers.Serializer):
    id = serializers.IntegerField(required=False, allow_null=True)
    name = serializers.CharField(max_length=100)
    name_en = serializers.CharField(max_length=100, required=False, allow_blank=True, default="")
    kind = serializers.ChoiceField(choices=AddOn.Kind.choices, default=AddOn.Kind.OTHER)
    per = serializers.ChoiceField(choices=ex.Per.choices, default=ex.Per.PERSON)
    required = serializers.BooleanField(default=False)
    is_active = serializers.BooleanField(default=True)
    choices = ChoiceInput(many=True)

    def validate(self, attrs):
        attrs["name"] = attrs["name"].strip()
        if not attrs["name"]:
            raise serializers.ValidationError(gettext("Bitte einen Namen angeben."))
        if not attrs["choices"]:
            raise serializers.ValidationError(
                gettext("Jede Zusatzleistung braucht mindestens eine Auswahl.")
            )
        if len(attrs["choices"]) > MAX_CHOICES:
            raise serializers.ValidationError(
                gettext("Höchstens {n} Auswahlen je Zusatzleistung.").format(n=MAX_CHOICES)
            )
        return attrs


class QuestionInput(serializers.Serializer):
    id = serializers.IntegerField(required=False, allow_null=True)
    text = serializers.CharField(max_length=200)
    text_en = serializers.CharField(max_length=200, required=False, allow_blank=True, default="")
    kind = serializers.ChoiceField(choices=Question.Kind.choices, default=Question.Kind.TEXT)
    choices = serializers.ListField(
        child=serializers.CharField(max_length=100), required=False, default=list, max_length=20
    )
    required = serializers.BooleanField(default=False)
    per = serializers.ChoiceField(choices=ex.Per.choices, default=ex.Per.REGISTRATION)
    is_active = serializers.BooleanField(default=True)

    def validate(self, attrs):
        attrs["text"] = attrs["text"].strip()
        if not attrs["text"]:
            raise serializers.ValidationError(gettext("Bitte die Frage angeben."))
        attrs["choices"] = [c.strip() for c in attrs["choices"] if c.strip()]
        if attrs["kind"] == Question.Kind.CHOICE and len(attrs["choices"]) < 2:
            raise serializers.ValidationError(
                gettext("Eine Auswahlfrage braucht mindestens zwei Antworten.")
            )
        if attrs["kind"] != Question.Kind.CHOICE:
            attrs["choices"] = []
        if attrs["kind"] == Question.Kind.HEALTH:
            # freiwillig und je Person (F11)
            attrs["required"] = False
            attrs["per"] = ex.Per.PERSON
        return attrs


class RuleInput(serializers.Serializer):
    days = serializers.IntegerField(min_value=1, max_value=365)
    percent = serializers.IntegerField(min_value=0, max_value=100)


class SetupInput(serializers.Serializer):
    opens_at = serializers.DateTimeField(required=False, allow_null=True, default=None)
    closes_at = serializers.DateTimeField()
    is_open = serializers.BooleanField(default=True)
    capacity = serializers.IntegerField(required=False, allow_null=True, default=None, min_value=1)
    max_persons = serializers.IntegerField(min_value=1, max_value=20, default=6)
    guests_allowed = serializers.BooleanField(default=True)
    due_days = serializers.IntegerField(min_value=0, max_value=90, default=14)
    category = serializers.IntegerField(required=False, allow_null=True, default=None)
    terms = serializers.CharField(max_length=5000, required=False, allow_blank=True, default="")
    waitlist = serializers.BooleanField(default=False)
    substitute_allowed = serializers.BooleanField(default=True)
    cancel_rules = RuleInput(many=True, required=False, default=list)
    cancel_fee_fixed = serializers.DecimalField(
        max_digits=8,
        decimal_places=2,
        min_value=Decimal(0),
        max_value=Decimal(10000),
        required=False,
        allow_null=True,
        default=None,
    )
    expire_unpaid_days = serializers.IntegerField(
        required=False, allow_null=True, default=None, min_value=1, max_value=90
    )
    prices = PriceInput(many=True)
    # Stufe A5; fehlt etwas, bleibt es wie es ist (ältere Stände)
    catering = serializers.BooleanField(required=False, default=None, allow_null=True)
    minors = serializers.BooleanField(required=False, default=None, allow_null=True)
    # Stufe A4: öffentliches Formular (nur bei öffentlichen Terminen)
    public = serializers.BooleanField(required=False, default=None, allow_null=True)
    # Stufe A8: Sammelanmeldung durch die Vereine (nur beim Dachverband)
    club_registration = serializers.BooleanField(required=False, default=None, allow_null=True)
    addons = AddOnInput(many=True, required=False, default=None, allow_null=True)
    questions = QuestionInput(many=True, required=False, default=None, allow_null=True)

    def validate_cancel_rules(self, value):
        if len(value) > services.MAX_RULES:
            raise serializers.ValidationError(
                gettext("Höchstens {n} Stufen für Stornogebühren.").format(n=services.MAX_RULES)
            )
        days = [r["days"] for r in value]
        if len(set(days)) != len(days):
            raise serializers.ValidationError(
                gettext("Jede Frist für Stornogebühren nur einmal angeben.")
            )
        return sorted(value, key=lambda r: -r["days"])

    def validate(self, attrs):
        if not attrs["prices"]:
            raise serializers.ValidationError(
                {"prices": gettext("Bitte mindestens einen Tarif angeben.")}
            )
        if len(attrs["prices"]) > MAX_PRICES:
            raise serializers.ValidationError(
                {"prices": gettext("Höchstens {n} Tarife.").format(n=MAX_PRICES)}
            )
        if attrs["addons"] is not None and len(attrs["addons"]) > MAX_ADDONS:
            raise serializers.ValidationError(
                {"addons": gettext("Höchstens {n} Zusatzleistungen.").format(n=MAX_ADDONS)}
            )
        if attrs["questions"] is not None:
            if len(attrs["questions"]) > MAX_QUESTIONS:
                raise serializers.ValidationError(
                    {"questions": gettext("Höchstens {n} Zusatzfragen.").format(n=MAX_QUESTIONS)}
                )
            health = [q for q in attrs["questions"] if q["kind"] == Question.Kind.HEALTH]
            if len(health) > 1:
                raise serializers.ValidationError(
                    {
                        "questions": gettext(
                            "Nach Allergien und Unverträglichkeiten nur einmal fragen."
                        )
                    }
                )
        if attrs["opens_at"] and attrs["opens_at"] >= attrs["closes_at"]:
            raise serializers.ValidationError(
                {"closes_at": gettext("Der Anmeldeschluss liegt vor dem Anmeldestart.")}
            )
        return attrs


class _OrgRegistrationMixin(OrgCalendarMixin):
    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not services.module_on(self.org):
            raise NotFound()
        if REGISTRATIONS_VIEW not in self.viewer.perms:
            raise PermissionDenied(gettext("Dafür fehlt dir die Berechtigung."))

    def event(self, pk: int):
        event = self.visible_event(pk)
        if not self.viewer.owns(event):
            raise NotFound()
        return event

    def require_edit(self, event) -> None:
        if REGISTRATIONS_EDIT not in self.viewer.perms or not self.viewer.can_edit(event):
            raise PermissionDenied(gettext("Dafür fehlt dir die Berechtigung."))

    def setup_for(self, event) -> RegistrationSetup:
        setup = services.setup_of(event)
        if setup is None:
            raise NotFound(gettext("Zu diesem Termin gibt es keine Anmeldung."))
        return setup

    def qualification_kinds(self, event) -> list[dict]:
        """Arten, die nach der Veranstaltung eingetragen werden dürfen (A6)."""
        if (
            REGISTRATIONS_EDIT not in self.viewer.perms
            or MEMBERS_EDIT not in self.viewer.perms
            or not self.viewer.can_edit(event)
        ):
            return []
        return [{"id": k.pk, "name": k.name} for k in onsite.qualification_kinds(self.org)]

    def payload(self, event, setup) -> dict:
        from django.db.models import Case, IntegerField, Value, When

        order = Case(
            When(status=Registration.Status.REGISTERED, then=Value(0)),
            When(status=Registration.Status.WAITING, then=Value(1)),
            default=Value(2),
            output_field=IntegerField(),
        )
        regs = (
            Registration.objects.filter(setup=setup)
            .select_related("invoice", "fee_invoice")
            .prefetch_related("participants__bookings__choice", "bookings__choice")
            .order_by(order, "created_at", "pk")
        )
        regs = list(regs)
        # Wartelistenplätze aus der Reihenfolge der Liste (Eingang, dann Nummer) statt einer
        # Zählabfrage je wartender Anmeldung
        waiting = [r.pk for r in regs if r.status == Registration.Status.WAITING]
        waitlist = {pk: place for place, pk in enumerate(waiting, start=1)}
        return {
            "event_id": event.pk,
            "setup_version": setup.version if setup is not None else None,
            "offer": services.offer_data(setup, full=True),
            "summary": services.summary(setup),
            "can_edit": REGISTRATIONS_EDIT in self.viewer.perms and self.viewer.can_edit(event),
            "can_set_prices": BILLING_EDIT in self.viewer.perms,
            "qualification_kinds": self.qualification_kinds(event),
            # Sammelanmeldung durch die Vereine (A8) gibt es nur beim Dachverband
            "club_registration_possible": self.org.type == Organization.Type.FEDERATION,
            "registrations": [registration_data(r, full=True, waitlist=waitlist) for r in regs],
        }


class SetupView(_OrgRegistrationMixin, APIView):
    """GET Stand mit allen Anmeldungen · PUT einrichten/ändern · DELETE (ohne Anmeldungen)."""

    def get(self, request, pk: int, **kwargs):
        event = self.event(pk)
        setup = services.setup_of(event)
        if setup is None:
            return Response(
                {
                    "event_id": event.pk,
                    "offer": None,
                    "can_edit": REGISTRATIONS_EDIT in self.viewer.perms
                    and self.viewer.can_edit(event),
                    "can_set_prices": BILLING_EDIT in self.viewer.perms,
                    "registrations": [],
                }
            )
        return Response(self.payload(event, setup))

    @transaction.atomic
    def put(self, request, pk: int, **kwargs):
        event = self.event(pk)
        self.require_edit(event)
        if event.rsvp_enabled:
            raise serializers.ValidationError(
                {
                    "detail": gettext(
                        "Der Termin hat Zu- und Absagen. Bitte diese zuerst ausschalten; ein "
                        "Termin hat entweder Zu- und Absagen oder eine verbindliche Anmeldung."
                    )
                }
            )
        data = SetupInput(data=request.data)
        data.is_valid(raise_exception=True)
        v = data.validated_data
        setup = services.setup_of(event)
        if setup is not None:
            # Wer die Anmeldung inzwischen anders eingerichtet hat, wird nicht überschrieben
            lock_and_check(
                request,
                setup,
                gettext("Die Anmeldung wurde inzwischen geändert. Bitte neu laden."),
            )
        paid = any(s["amount"] > 0 for p in v["prices"] for s in p["steps"])
        old_paid = (
            setup is not None
            and PriceStep.objects.filter(price__setup=setup, amount__gt=0).exists()
        )
        if (paid or old_paid) and BILLING_EDIT not in self.viewer.perms:
            raise PermissionDenied(
                gettext(
                    "Preise legt fest, wer Rechnungen bearbeiten darf. Ohne dieses Recht sind nur "
                    "kostenlose Tarife möglich."
                )
            )
        category = None
        if v["category"] is not None:
            from finance.models import Category

            category = Category.objects.filter(
                organization=self.org, pk=v["category"], kind="income"
            ).first()
            if category is None:
                raise serializers.ValidationError(
                    {"category": gettext("Bitte eine Einnahme-Kategorie wählen.")}
                )
        created = setup is None
        if created:
            setup = RegistrationSetup(event=event)
        for field in (
            "opens_at",
            "closes_at",
            "is_open",
            "capacity",
            "max_persons",
            "guests_allowed",
            "due_days",
            "terms",
            "waitlist",
            "substitute_allowed",
            "cancel_fee_fixed",
            "expire_unpaid_days",
        ):
            setattr(setup, field, v[field])
        setup.cancel_rules = [dict(r) for r in v["cancel_rules"]]
        setup.category = category
        for field in ("catering", "minors"):
            if v[field] is not None:
                setattr(setup, field, v[field])
        if v["public"] is not None:
            if v["public"] and event.visibility != Event.Visibility.PUBLIC:
                raise serializers.ValidationError(
                    {
                        "public": gettext(
                            "Eine öffentliche Anmeldung gibt es nur bei Terminen mit der "
                            "Sichtbarkeit „nach außen öffentlich“."
                        )
                    }
                )
            setup.public = v["public"]
            public.ensure_key(setup)
        if v["club_registration"] is not None:
            if v["club_registration"] and self.org.type != Organization.Type.FEDERATION:
                raise serializers.ValidationError(
                    {
                        "club_registration": gettext(
                            "Sammelanmeldungen durch Vereine gibt es nur beim Dachverband."
                        )
                    }
                )
            setup.club_registration = v["club_registration"]
        setup.save()
        if paid and services.payment_category(setup) is None:
            raise serializers.ValidationError(
                {
                    "category": gettext(
                        "Bitte eine Kategorie für die Kasse wählen (oder unter Finanzen › "
                        "Einrichtung eine Kategorie für Zahlungen)."
                    )
                }
            )
        self._save_prices(setup, v["prices"])
        paid_extras = v["addons"] is not None and any(
            c["amount"] > 0 for a in v["addons"] for c in a["choices"]
        )
        if paid_extras and BILLING_EDIT not in self.viewer.perms:
            raise PermissionDenied(
                gettext(
                    "Preise legt fest, wer Rechnungen bearbeiten darf. Ohne dieses Recht sind nur "
                    "kostenlose Tarife möglich."
                )
            )
        if v["addons"] is not None:
            self._save_addons(setup, v["addons"])
        if v["questions"] is not None:
            if any(q["kind"] == Question.Kind.HEALTH for q in v["questions"]) and not (
                ex.health_allowed(setup)
            ):
                raise serializers.ValidationError(
                    {
                        "questions": gettext(
                            "Nach Allergien und Unverträglichkeiten darf nur gefragt werden, wenn "
                            "es bei der Veranstaltung Essen gibt (mit Verpflegung oder einer "
                            "Zusatzleistung der Art Essen)."
                        )
                    }
                )
            self._save_questions(setup, v["questions"])
        if not ex.health_allowed(setup):
            # Kein Essen mehr: Frage abschalten, schon erfasste Angaben löschen (F11)
            setup.questions.filter(kind=Question.Kind.HEALTH).update(is_active=False)
            ex.wipe_health(setup)
        # Mehr Plätze oder Warteliste: wer wartet, rückt nach
        services.move_up(setup, request.user)
        if created and event.project_id is None and "finance" in (self.org.enabled_modules or []):
            # Finanz-Veranstaltung vorschlagen: Einnahmen landen in der Auswertung
            from finance.models import Project

            project = Project.objects.create(
                organization=self.org,
                name=event.title[:200],
                starts_on=timezone.localtime(event.starts_at).date(),
                ends_on=timezone.localtime(event.ends_at).date(),
                created_by=request.user,
            )
            event.project = project
            event.save(update_fields=["project"])
        record(
            self.org,
            request.user,
            "create" if created else "update",
            event,
            {"Anmeldung": [None if created else "geändert", "eingerichtet"]},
        )
        return Response(self.payload(event, setup))

    def _save_prices(self, setup: RegistrationSetup, prices: list[dict]) -> None:
        existing = {p.pk: p for p in setup.prices.all()}
        keep: set[int] = set()
        for index, item in enumerate(prices):
            price = existing.get(item.get("id") or 0)
            if price is None:
                price = PriceOption(setup=setup)
            used = price.pk is not None and Participant.objects.filter(price=price).exists()
            for field in ("name", "name_en", "applies", "age_from", "age_to", "capacity"):
                setattr(price, field, item[field])
            price.vat_rate = item["vat_rate"]
            price.is_active = item["is_active"]
            price.position = index
            price.save()
            keep.add(price.pk)
            # Gebuchte Stufen bleiben erhalten (die Anmeldungen verweisen darauf); geändert
            # wird, was neu kommt. Die Preise der Anmeldungen sind ohnehin festgehalten.
            old_steps = list(price.steps.all())
            for pos, step_in in enumerate(item["steps"]):
                step = old_steps[pos] if pos < len(old_steps) else PriceStep(price=price)
                step.name = step_in["name"].strip()
                step.amount = step_in["amount"]
                step.until_date = step_in["until_date"]
                step.until_count = step_in["until_count"]
                step.position = pos
                step.save()
            for step in old_steps[len(item["steps"]) :]:
                if used and Participant.objects.filter(step=step).exists():
                    # gebuchte Stufe: ans Ende, nicht mehr gültig
                    step.until_date = timezone.localdate().replace(year=2000)
                    step.position = 99
                    step.save()
                else:
                    step.delete()
        for pk, price in existing.items():
            if pk in keep:
                continue
            if Participant.objects.filter(price=price).exists():
                price.is_active = False
                price.save(update_fields=["is_active"])
            else:
                price.delete()

    def _save_addons(self, setup: RegistrationSetup, items: list[dict]) -> None:
        existing = {a.pk: a for a in setup.addons.all()}
        keep: set[int] = set()
        for index, item in enumerate(items):
            addon = existing.get(item.get("id") or 0) or AddOn(setup=setup)
            for name in ("name", "name_en", "kind", "per", "required", "is_active"):
                setattr(addon, name, item[name])
            addon.position = index
            addon.save()
            keep.add(addon.pk)
            choices = {c.pk: c for c in addon.choices.all()}
            kept: set[int] = set()
            for pos, c_in in enumerate(item["choices"]):
                choice = choices.get(c_in.get("id") or 0) or AddOnChoice(addon=addon)
                choice.name = c_in["name"].strip()[:100]
                choice.name_en = c_in["name_en"].strip()[:100]
                # Gebuchte Preise sind festgehalten; ein neuer Preis gilt für neue Buchungen
                choice.amount = c_in["amount"]
                choice.vat_rate = c_in["vat_rate"]
                choice.capacity = c_in["capacity"]
                choice.is_active = c_in["is_active"]
                choice.position = pos
                choice.save()
                kept.add(choice.pk)
            for pk, choice in choices.items():
                if pk in kept:
                    continue
                if Booking.objects.filter(choice=choice).exists():
                    choice.is_active = False
                    choice.save(update_fields=["is_active"])
                else:
                    choice.delete()
        for pk, addon in existing.items():
            if pk in keep:
                continue
            if Booking.objects.filter(choice__addon=addon).exists():
                addon.is_active = False
                addon.save(update_fields=["is_active"])
            else:
                addon.delete()

    def _save_questions(self, setup: RegistrationSetup, items: list[dict]) -> None:
        existing = {q.pk: q for q in setup.questions.all()}
        keep: set[int] = set()
        for index, item in enumerate(items):
            q = existing.get(item.get("id") or 0) or Question(setup=setup)
            for name in ("text", "text_en", "kind", "choices", "required", "per", "is_active"):
                setattr(q, name, item[name])
            q.position = index
            q.save()
            keep.add(q.pk)
        # Antworten bleiben an den Anmeldungen; entfernte Fragen werden nur ausgeblendet
        for pk, q in existing.items():
            if pk not in keep:
                q.is_active = False
                q.position = 99
                q.save(update_fields=["is_active", "position"])

    @transaction.atomic
    def delete(self, request, pk: int, **kwargs):
        event = self.event(pk)
        self.require_edit(event)
        setup = self.setup_for(event)
        if setup.registrations.exists():
            raise serializers.ValidationError(
                {
                    "detail": gettext(
                        "Es gibt schon Anmeldungen. Bitte die Anmeldung schließen statt sie zu "
                        "entfernen."
                    )
                }
            )
        setup.delete()
        record(self.org, request.user, "update", event, {"Anmeldung": ["eingerichtet", None]})
        return Response(status=status.HTTP_204_NO_CONTENT)


class GuardianIn(serializers.Serializer):
    name = serializers.CharField(max_length=200, required=False, allow_blank=True, default="")
    phone = serializers.CharField(max_length=50, required=False, allow_blank=True, default="")
    email = serializers.EmailField(required=False, allow_blank=True, default="")
    address = serializers.CharField(max_length=1000, required=False, allow_blank=True, default="")


class ExtrasIn(serializers.Serializer):
    # Zusatzleistung → Auswahl, Frage → Antwort (Schlüssel sind die IDs)
    addons = serializers.DictField(
        child=serializers.IntegerField(allow_null=True), required=False, default=dict
    )
    answers = serializers.DictField(required=False, default=dict)


class PersonIn(ExtrasIn):
    membership_id = serializers.IntegerField(required=False, allow_null=True, default=None)
    name = serializers.CharField(max_length=200, required=False, allow_blank=True, default="")
    birth_date = serializers.DateField(required=False, allow_null=True, default=None)
    price_id = serializers.IntegerField()
    health = serializers.CharField(max_length=500, required=False, allow_blank=True, default="")
    guardians = GuardianIn(many=True, required=False, default=list, max_length=MAX_GUARDIANS)


def _extras(data: dict) -> ex.Extras:
    def ids(raw: dict) -> dict[int, int]:
        result = {}
        for key, value in (raw or {}).items():
            try:
                result[int(key)] = value
            except (TypeError, ValueError):
                raise serializers.ValidationError(gettext("Ungültige Zusatzleistung.")) from None
        return result

    return ex.Extras(
        addons=ids(data.get("addons") or {}),
        answers={str(k): v for k, v in (data.get("answers") or {}).items()},
        health=data.get("health", ""),
        guardians=[dict(g) for g in data.get("guardians") or []],
    )


class BoardRegistrationIn(serializers.Serializer):
    membership_id = serializers.IntegerField(required=False, allow_null=True, default=None)
    name = serializers.CharField(max_length=200, required=False, allow_blank=True, default="")
    email = serializers.EmailField(required=False, allow_blank=True, default="")
    phone = serializers.CharField(max_length=50, required=False, allow_blank=True, default="")
    address = serializers.CharField(max_length=1000, required=False, allow_blank=True, default="")
    note = serializers.CharField(max_length=500, required=False, allow_blank=True, default="")
    persons = PersonIn(many=True)
    addons = serializers.DictField(
        child=serializers.IntegerField(allow_null=True), required=False, default=dict
    )
    answers = serializers.DictField(required=False, default=dict)
    health_consent = serializers.BooleanField(default=False)


def _person_inputs(setup, persons: list[dict], allowed_members=None) -> list:
    prices = {p.pk: p for p in setup.prices.all()}
    ids = [p["membership_id"] for p in persons if p["membership_id"]]
    members = {
        m.pk: m
        for m in Membership.objects.filter(
            pk__in=ids, organization=setup.organization, purged_at__isnull=True
        ).select_related("person")
    }
    result = []
    for p in persons:
        price = prices.get(p["price_id"])
        if price is None:
            raise serializers.ValidationError(gettext("Bitte einen gültigen Tarif wählen."))
        member = None
        if p["membership_id"]:
            member = members.get(p["membership_id"])
            if member is None or (allowed_members is not None and member.pk not in allowed_members):
                raise serializers.ValidationError(gettext("Unbekanntes Mitglied."))
        name = member.person.display_name if member else p["name"].strip()
        result.append(
            services.PersonInput(
                membership=member,
                name=name,
                birth_date=p["birth_date"],
                price=price,
                extras=_extras(p),
            )
        )
    return result


def _contact(member: Membership) -> dict:
    from members.services import contact_for

    contact = contact_for(member.person, member.organization)
    address = ""
    if contact is not None:
        address = "\n".join(
            x for x in (contact.street, f"{contact.postal_code} {contact.city}".strip()) if x
        )
    return {
        "name": member.person.display_name,
        "email": contact.email if contact else "",
        "phone": (getattr(contact, "mobile", "") or getattr(contact, "phone", ""))
        if contact
        else "",
        "address": address,
    }


class RegistrationListView(_OrgRegistrationMixin, APIView):
    """POST: Verwaltung meldet jemanden an (Mitglied oder Gast)."""

    def post(self, request, pk: int, **kwargs):
        event = self.event(pk)
        self.require_edit(event)
        setup = self.setup_for(event)
        data = BoardRegistrationIn(data=request.data)
        data.is_valid(raise_exception=True)
        v = data.validated_data
        booker = None
        contact = {
            "name": v["name"],
            "email": v["email"],
            "phone": v["phone"],
            "address": v["address"],
        }
        if v["membership_id"]:
            booker = (
                Membership.objects.filter(
                    pk=v["membership_id"], organization=self.org, purged_at__isnull=True
                )
                .select_related("person", "organization")
                .first()
            )
            if booker is None:
                raise serializers.ValidationError(gettext("Unbekanntes Mitglied."))
            contact = {**_contact(booker), **{k: val for k, val in contact.items() if val}}
            contact["name"] = booker.person.display_name
        persons = _person_inputs(setup, v["persons"])
        with transaction.atomic():
            reg = services.register(
                setup,
                persons,
                booker=booker,
                note=v["note"],
                source=Registration.Source.BOARD,
                user=request.user,
                extras=_extras(v),
                health_consent=v["health_consent"],
                **contact,
            )
            record(
                self.org,
                request.user,
                "update",
                event,
                {f"Anmeldung {reg.display_number}": [None, reg.name]},
            )
        return Response(self.payload(event, setup), status=status.HTTP_201_CREATED)


class CancelIn(serializers.Serializer):
    reason = serializers.CharField(max_length=300, required=False, allow_blank=True, default="")
    # Nur diese Personen abmelden (leer: alle)
    participants = serializers.ListField(
        child=serializers.IntegerField(), required=False, allow_null=True, default=None
    )
    # Stornogebühr im Einzelfall erlassen (nur Verwaltung, mit Grund)
    waive = serializers.BooleanField(default=False)


def _quote(reg: Registration, participants: str | None) -> dict:
    """Vorschau der Stornogebühr; ``participants``: „3,4“ für einzelne Personen."""
    rows = list(reg.participants.filter(status=Participant.Status.ACTIVE))
    if participants:
        try:
            ids = {int(x) for x in participants.split(",") if x.strip()}
        except ValueError:
            ids = set()
        rows = [p for p in rows if p.pk in ids]
    return services.fee_quote(reg, rows).data()


def _cancel_label(reg: Registration, ids: list[int] | None) -> str:
    if not ids:
        return "abgemeldet"
    names = [p.name for p in reg.participants.filter(pk__in=ids)]
    return "abgemeldet: " + ", ".join(names)


class RegistrationCancelView(_OrgRegistrationMixin, APIView):
    """GET Vorschau der Stornogebühr (?participants=1,2) · POST abmelden."""

    def registration(self, pk: int, reg_id: int):
        event = self.event(pk)
        setup = self.setup_for(event)
        reg = Registration.objects.filter(setup=setup, pk=reg_id).first()
        if reg is None:
            raise NotFound()
        return event, setup, reg

    def get(self, request, pk: int, reg_id: int, **kwargs):
        _event, _setup, reg = self.registration(pk, reg_id)
        return Response(_quote(reg, request.query_params.get("participants")))

    def post(self, request, pk: int, reg_id: int, **kwargs):
        event, setup, reg = self.registration(pk, reg_id)
        self.require_edit(event)
        data = CancelIn(data=request.data)
        data.is_valid(raise_exception=True)
        v = data.validated_data
        if v["waive"] and not v["reason"].strip():
            raise serializers.ValidationError(
                {"reason": gettext("Bitte einen Grund angeben, wenn die Gebühr erlassen wird.")}
            )
        with transaction.atomic():
            label = _cancel_label(reg, v["participants"])
            services.cancel(
                reg,
                user=request.user,
                reason=v["reason"],
                participants=v["participants"] or None,
                waive=v["waive"],
            )
            change = {f"Anmeldung {reg.display_number}": [reg.name, label]}
            if v["waive"]:
                change["Stornogebühr"] = [None, f"erlassen: {v['reason'].strip()}"]
            record(self.org, request.user, "update", event, change)
        return Response(self.payload(event, setup))


def tickets_response(reg: Registration, members: set[int] | None = None) -> HttpResponse:
    if not tickets.has_tickets(reg, members):
        raise NotFound(gettext("Für diese Anmeldung gibt es keine Eintrittskarten."))
    resp = HttpResponse(tickets.pdf(reg, members), content_type="application/pdf")
    resp["Content-Disposition"] = f'inline; filename="{tickets.filename(reg)}"'
    resp["Cache-Control"] = "private, no-store"
    return resp


class RegistrationTicketsView(RegistrationCancelView):
    """GET: Eintrittskarten einer Anmeldung als PDF (A6)."""

    def get(self, request, pk: int, reg_id: int, **kwargs):
        _event, _setup, reg = self.registration(pk, reg_id)
        return tickets_response(reg)

    def post(self, request, *args, **kwargs):
        raise NotFound()


class CheckInIn(serializers.Serializer):
    code = serializers.CharField(max_length=200, required=False, allow_blank=True, default="")
    participant = serializers.IntegerField(required=False, allow_null=True, default=None)
    undo = serializers.BooleanField(required=False, default=False)


class CheckInView(_OrgRegistrationMixin, APIView):
    """Einlass vor Ort (A6): GET alle Personen verbindlicher Anmeldungen mit Stand ·
    POST ``{code}`` (gescannte Eintrittskarte) oder ``{participant}`` abhaken, ``undo`` zurück."""

    def get(self, request, pk: int, **kwargs):
        event = self.event(pk)
        setup = self.setup_for(event)
        rows = tickets.entries(setup)
        return Response(
            {
                "event_id": event.pk,
                "title": event.title,
                "can_edit": REGISTRATIONS_EDIT in self.viewer.perms and self.viewer.can_edit(event),
                # Abendkasse: Rechnungen liegen beim Verein bzw. Dachverband selbst
                "can_cash": BILLING_EDIT in self.viewer.perms
                and self.viewer.kind == "org"
                and event.organization_id == self.org.pk,
                "participants": rows,
                "count": len(rows),
                "checked_in": sum(1 for r in rows if r["checked_in_at"]),
            }
        )

    def post(self, request, pk: int, **kwargs):
        event = self.event(pk)
        self.require_edit(event)
        setup = self.setup_for(event)
        data = CheckInIn(data=request.data)
        data.is_valid(raise_exception=True)
        v = data.validated_data
        if v["participant"] is None and not v["code"].strip():
            raise serializers.ValidationError({"code": gettext("Bitte einen Code angeben.")})
        with transaction.atomic():
            result, row = tickets.check_in(
                setup,
                participant=v["participant"],
                scanned=v["code"],
                user=request.user,
                undo=v["undo"],
            )
        messages = {
            "ok": gettext("Eingelassen."),
            "already": gettext("Schon eingelassen."),
            "undone": gettext("Einlass zurückgenommen."),
            "unknown": gettext("Unbekannter Code."),
            "other": gettext("Diese Karte gilt für einen anderen Termin."),
            "cancelled": gettext("Diese Person ist abgemeldet."),
        }
        return Response({"result": result, "message": messages[result], "participant": row})


class ScanLinkIn(serializers.Serializer):
    label = serializers.CharField(max_length=100)
    addon = serializers.IntegerField(required=False, allow_null=True, default=None)
    material = serializers.IntegerField(required=False, allow_null=True, default=None)
    material_return = serializers.BooleanField(required=False, default=False)
    expires_at = serializers.DateTimeField(required=False, allow_null=True, default=None)
    allow_search = serializers.BooleanField(required=False, default=False)
    cash_account = serializers.IntegerField(required=False, allow_null=True, default=None)
    cashier = serializers.CharField(max_length=100, required=False, allow_blank=True, default="")


class ScanLinksView(_OrgRegistrationMixin, APIView):
    """Scan-Links für Personal ohne Konto (A6): GET Liste mit Links · POST ``{label, addon?,
    material?, material_return?, allow_search?, cash_account?, cashier?, expires_at?}`` neuer
    Link für den Einlass, eine Zusatzleistung oder Material; mit ``cash_account`` nimmt das
    Personal offene Teilnahmegebühren bar an (Kassen-Link)."""

    def _cash_accounts(self, event) -> list:
        from finance.models import Account

        if (
            BILLING_EDIT not in self.viewer.perms
            or self.viewer.kind != "org"
            or event.organization_id != self.org.pk
        ):
            return []
        return list(
            Account.objects.filter(
                organization=self.org, kind=Account.Kind.CASH, is_active=True
            ).order_by("name")
        )

    def get(self, request, pk: int, **kwargs):
        event = self.event(pk)
        self.require_edit(event)
        setup = self.setup_for(event)
        links = setup.scan_links.select_related(
            "setup__organization", "setup__event", "addon", "material", "cash_account"
        )
        return Response(
            {
                "links": [scanning.link_data(link, with_url=True) for link in links],
                "addons": [
                    {"id": a.pk, "name": a.name} for a in setup.addons.filter(is_active=True)
                ],
                "materials": [
                    materials.material_data(m) for m in setup.materials.filter(is_active=True)
                ],
                # Kassen-Links: nur wer Rechnungen bearbeiten darf, mit den Barkassen
                "cash_accounts": [{"id": a.pk, "name": a.name} for a in self._cash_accounts(event)],
                "default_expires_at": scanning.default_expiry(setup),
            }
        )

    def post(self, request, pk: int, **kwargs):
        event = self.event(pk)
        self.require_edit(event)
        setup = self.setup_for(event)
        data = ScanLinkIn(data=request.data)
        data.is_valid(raise_exception=True)
        v = data.validated_data
        if setup.scan_links.filter(revoked_at__isnull=True).count() >= scanning.MAX_LINKS:
            raise serializers.ValidationError(
                gettext("Höchstens {n} Scan-Links je Termin.").format(n=scanning.MAX_LINKS)
            )
        addon = None
        if v["addon"] is not None:
            addon = setup.addons.filter(pk=v["addon"]).first()
            if addon is None:
                raise serializers.ValidationError({"addon": gettext("Unbekannte Zusatzleistung.")})
        material = None
        if v["material"] is not None:
            material = setup.materials.filter(pk=v["material"], is_active=True).first()
            if material is None or addon is not None:
                raise serializers.ValidationError({"material": gettext("Unbekanntes Material.")})
            if v["material_return"] and not material.returnable:
                raise serializers.ValidationError(
                    {"material": gettext("Dieses Material wird nicht zurückgegeben.")}
                )
        cash_account = None
        if v["cash_account"] is not None:
            cash_account = next(
                (a for a in self._cash_accounts(event) if a.pk == v["cash_account"]), None
            )
            if cash_account is None:
                raise serializers.ValidationError(
                    {"cash_account": gettext("Bitte eine Barkasse wählen.")}
                )
        expires = v["expires_at"]
        if expires is not None and expires <= timezone.now():
            raise serializers.ValidationError(
                {"expires_at": gettext("Das Ende muss in der Zukunft liegen.")}
            )
        link = scanning.create(
            setup,
            label=v["label"],
            addon=addon,
            material=material,
            material_return=v["material_return"],
            expires_at=expires,
            allow_search=v["allow_search"],
            cash_account=cash_account,
            cashier=v["cashier"],
            user=request.user,
        )
        record(
            self.org,
            request.user,
            "update",
            event,
            {"Scan-Link": [None, f"{link.label} ({scanning.station(link)})"]},
        )
        return Response(scanning.link_data(link, with_url=True), status=status.HTTP_201_CREATED)


class MaterialIn(serializers.Serializer):
    name = serializers.CharField(max_length=100)
    returnable = serializers.BooleanField(required=False, default=False)


class MaterialsView(_OrgRegistrationMixin, APIView):
    """Material vor Ort (A6): GET Liste je Person mit Ausgabe und Rückgabe, dazu die
    Druckoptionen für Namensschilder · POST ``{name, returnable}`` neues Material."""

    def get(self, request, pk: int, **kwargs):
        event = self.event(pk)
        setup = self.setup_for(event)
        data = materials.board(setup)
        data["can_edit"] = REGISTRATIONS_EDIT in self.viewer.perms and self.viewer.can_edit(event)
        data["labels"] = onsite.label_options(setup)
        return Response(data)

    def post(self, request, pk: int, **kwargs):
        event = self.event(pk)
        self.require_edit(event)
        setup = self.setup_for(event)
        data = MaterialIn(data=request.data)
        data.is_valid(raise_exception=True)
        if setup.materials.filter(is_active=True).count() >= materials.MAX_MATERIALS:
            raise serializers.ValidationError(
                gettext("Höchstens {n} Materialien je Termin.").format(n=materials.MAX_MATERIALS)
            )
        m = Material.objects.create(
            setup=setup,
            name=data.validated_data["name"].strip(),
            returnable=data.validated_data["returnable"],
            position=setup.materials.count(),
        )
        record(self.org, request.user, "update", event, {"Material": [None, m.name]})
        return Response(materials.material_data(m), status=status.HTTP_201_CREATED)


class MaterialView(_OrgRegistrationMixin, APIView):
    """PATCH ``{name?, returnable?}`` · DELETE: Material entfernen (mit Ausgaben nur
    ausblenden, damit nachvollziehbar bleibt, wer was bekommen hat)."""

    def _material(self, pk: int, material_id: int):
        event = self.event(pk)
        self.require_edit(event)
        setup = self.setup_for(event)
        m = setup.materials.filter(pk=material_id, is_active=True).first()
        if m is None:
            raise NotFound()
        return event, m

    def patch(self, request, pk: int, material_id: int, **kwargs):
        event, m = self._material(pk, material_id)
        data = MaterialIn(data={"name": m.name, "returnable": m.returnable, **request.data})
        data.is_valid(raise_exception=True)
        m.name = data.validated_data["name"].strip()
        m.returnable = data.validated_data["returnable"]
        m.save(update_fields=["name", "returnable"])
        return Response(materials.material_data(m))

    def delete(self, request, pk: int, material_id: int, **kwargs):
        event, m = self._material(pk, material_id)
        if m.handouts.exists():
            m.is_active = False
            m.save(update_fields=["is_active"])
            m.scan_links.filter(revoked_at__isnull=True).update(revoked_at=timezone.now())
        else:
            m.delete()
        record(self.org, request.user, "update", event, {"Material": [m.name, None]})
        return Response(status=status.HTTP_204_NO_CONTENT)


class HandoutIn(serializers.Serializer):
    participant = serializers.IntegerField()
    material = serializers.IntegerField()
    action = serializers.ChoiceField(choices=["out", "return", "undo"])


class HandoutView(_OrgRegistrationMixin, APIView):
    """POST ``{participant, material, action: out|return|undo}``: Material ausgeben,
    zurücknehmen oder den letzten Schritt rückgängig machen. Antwort wie GET materials/."""

    def post(self, request, pk: int, **kwargs):
        event = self.event(pk)
        self.require_edit(event)
        setup = self.setup_for(event)
        data = HandoutIn(data=request.data)
        data.is_valid(raise_exception=True)
        v = data.validated_data
        m = setup.materials.filter(pk=v["material"], is_active=True).first()
        p = (
            Participant.objects.filter(
                pk=v["participant"],
                registration__setup=setup,
                registration__status=Registration.Status.REGISTERED,
                status=Participant.Status.ACTIVE,
            )
            .select_related("registration")
            .first()
        )
        if m is None or p is None:
            raise NotFound()
        if v["action"] == "return" and not m.returnable:
            raise serializers.ValidationError(gettext("Dieses Material wird nicht zurückgegeben."))
        with transaction.atomic():
            result, _h = materials.apply(m, p, v["action"], user=request.user)
        if result == "not_out":
            raise serializers.ValidationError(gettext("Dieses Material wurde nicht ausgegeben."))
        out = materials.board(setup)
        out["can_edit"] = True
        out["labels"] = onsite.label_options(setup)
        out["result"] = result
        return Response(out)


class ScanLinkView(_OrgRegistrationMixin, APIView):
    """DELETE: Scan-Link sperren (bleibt in der Liste, damit nachvollziehbar ist, wer wann
    gescannt hat)."""

    def delete(self, request, pk: int, link_id: int, **kwargs):
        event = self.event(pk)
        self.require_edit(event)
        setup = self.setup_for(event)
        link = setup.scan_links.filter(pk=link_id).first()
        if link is None:
            raise NotFound()
        if link.revoked_at is None:
            link.revoked_at = timezone.now()
            link.save(update_fields=["revoked_at"])
            record(self.org, request.user, "update", event, {"Scan-Link": [link.label, None]})
        return Response(status=status.HTTP_204_NO_CONTENT)


def _pdf(content: bytes, name: str) -> HttpResponse:
    resp = HttpResponse(content, content_type="application/pdf")
    resp["Content-Disposition"] = f'inline; filename="{name}"'
    resp["Cache-Control"] = "private, no-store"
    return resp


class BadgesView(_OrgRegistrationMixin, APIView):
    """GET: Namensschilder oder Aufkleber aller Personen verbindlicher Anmeldungen als PDF
    (A6). ``?format=badge|label24|label8&fields=event,name,club,…,q<Frage>``; ohne Angaben
    Namensschilder mit Veranstaltung, Name und Verein."""

    def get(self, request, pk: int, **kwargs):
        event = self.event(pk)
        setup = self.setup_for(event)
        fmt = request.query_params.get("format", "badge")
        if fmt not in onsite.FORMATS:
            fmt = "badge"
        fields = onsite.clean_fields(request.query_params.get("fields", ""), setup)
        name = "namensschilder.pdf" if fmt == "badge" else "aufkleber.pdf"
        return _pdf(onsite.labels_pdf(setup, fmt, fields), name)


class CertificatesView(_OrgRegistrationMixin, APIView):
    """GET: Teilnahmebescheinigungen im Briefbogen als PDF (A6)."""

    def get(self, request, pk: int, **kwargs):
        event = self.event(pk)
        self.require_edit(event)
        setup = self.setup_for(event)
        return _pdf(onsite.certificates_pdf(setup, request.user), "teilnahmebescheinigungen.pdf")


class QualificationIn(serializers.Serializer):
    kind = serializers.IntegerField()
    acquired_on = serializers.DateField(required=False, allow_null=True, default=None)


class QualificationView(_OrgRegistrationMixin, APIView):
    """POST ``{kind, acquired_on?}``: Qualifikation für alle teilnehmenden Mitglieder (A6)."""

    def post(self, request, pk: int, **kwargs):
        event = self.event(pk)
        kinds = {k["id"]: k for k in self.qualification_kinds(event)}
        if not kinds:
            raise PermissionDenied(gettext("Dafür fehlt dir die Berechtigung."))
        setup = self.setup_for(event)
        data = QualificationIn(data=request.data)
        data.is_valid(raise_exception=True)
        v = data.validated_data
        if v["kind"] not in kinds:
            raise serializers.ValidationError({"kind": gettext("Bitte eine Qualifikation wählen.")})
        acquired = v["acquired_on"] or onsite.last_day(event)
        if acquired > timezone.localdate():
            raise serializers.ValidationError(
                {"acquired_on": gettext("Das Datum liegt in der Zukunft.")}
            )
        from qualifications.models import QualificationType

        kind = QualificationType.objects.get(organization=self.org, pk=v["kind"])
        result = onsite.add_qualification(setup, kind, request.user, acquired)
        return Response(result)


class SubstituteIn(serializers.Serializer):
    membership_id = serializers.IntegerField(required=False, allow_null=True, default=None)
    name = serializers.CharField(max_length=200, required=False, allow_blank=True, default="")
    birth_date = serializers.DateField(required=False, allow_null=True, default=None)
    guardians = GuardianIn(many=True, required=False, default=list, max_length=MAX_GUARDIANS)


def _substitute(org, reg, participant_id: int, data: dict, user, allowed=None, by_member=False):
    p = reg.participants.filter(pk=participant_id).first()
    if p is None:
        raise NotFound()
    member = None
    if data["membership_id"]:
        member = (
            Membership.objects.filter(
                pk=data["membership_id"], organization=org, purged_at__isnull=True
            )
            .select_related("person")
            .first()
        )
        if member is None or (allowed is not None and member.pk not in allowed):
            raise serializers.ValidationError(gettext("Unbekanntes Mitglied."))
    old = services.substitute(
        p,
        name=data["name"],
        membership=member,
        birth_date=data["birth_date"],
        user=user,
        by_member=by_member,
        guardians=[dict(g) for g in data.get("guardians") or []],
    )
    p.refresh_from_db()
    return {f"Anmeldung {reg.display_number}": [old, f"Ersatzperson {p.name}"]}


class RegistrationSubstituteView(_OrgRegistrationMixin, APIView):
    """POST: Ersatzperson statt einer angemeldeten Person (Tarif und Preis bleiben)."""

    def post(self, request, pk: int, reg_id: int, participant_id: int, **kwargs):
        event = self.event(pk)
        self.require_edit(event)
        setup = self.setup_for(event)
        reg = Registration.objects.filter(setup=setup, pk=reg_id).first()
        if reg is None:
            raise NotFound()
        data = SubstituteIn(data=request.data)
        data.is_valid(raise_exception=True)
        with transaction.atomic():
            change = _substitute(self.org, reg, participant_id, data.validated_data, request.user)
            record(self.org, request.user, "update", event, change)
        return Response(self.payload(event, setup))


class RegistrationExportView(_OrgRegistrationMixin, APIView):
    """Teilnehmerliste als Excel."""

    def get(self, request, pk: int, **kwargs):
        event = self.event(pk)
        setup = self.setup_for(event)
        # Gesundheitsangaben nur auf ausdrücklichen Wunsch (?health=1)
        health = request.query_params.get("health") == "1" and ex.health_allowed(setup)
        addons = list(setup.addons.all())
        questions = [q for q in setup.questions.all() if q.kind != Question.Kind.HEALTH]
        wb = Workbook()
        ws = wb.active
        ws.title = gettext("Teilnehmende")[:30]
        head = [
            gettext("Anmeldung"),
            gettext("Name"),
            gettext("Tarif"),
            gettext("Betrag"),
            gettext("angemeldet von"),
            gettext("E-Mail"),
            gettext("Telefon"),
            gettext("Rechnung"),
            gettext("bezahlt"),
            gettext("Bemerkung"),
            *[safe_cell(a.name) for a in addons],
            *[safe_cell(q.text) for q in questions],
            *([gettext("Erziehungsberechtigte")] if setup.minors else []),
            *([gettext("Allergien und Unverträglichkeiten")] if health else []),
        ]
        ws.append(head)
        for cell in ws[1]:
            cell.font = Font(bold=True)
        labels = {
            "free": gettext("kostenlos"),
            "open": gettext("offen"),
            "partly": gettext("teilweise"),
            "paid": gettext("bezahlt"),
            "cancelled": gettext("abgemeldet"),
        }
        regs = (
            Registration.objects.filter(setup=setup, status=Registration.Status.REGISTERED)
            .select_related("invoice")
            .prefetch_related("participants__bookings__choice", "bookings__choice")
        )
        for reg in regs:
            for p in reg.participants.all():
                if p.status != Participant.Status.ACTIVE:
                    continue
                ws.append(
                    [
                        safe_cell(reg.display_number),
                        safe_cell(p.name),
                        safe_cell(p.price_name),
                        float(p.amount),
                        safe_cell(reg.name),
                        safe_cell(reg.email),
                        safe_cell(reg.phone),
                        safe_cell(reg.invoice.display_number if reg.invoice else ""),
                        labels[services.paid_state(reg)],
                        safe_cell(reg.note),
                        *self._extra_cells(reg, p, addons, questions, setup.minors, health),
                    ]
                )
        waiting = (
            Registration.objects.filter(setup=setup, status=Registration.Status.WAITING)
            .prefetch_related("participants__bookings__choice", "bookings__choice")
            .order_by("created_at", "pk")
        )
        if waiting:
            wl = wb.create_sheet(gettext("Warteliste")[:30])
            wl.append(
                [
                    gettext("Platz"),
                    gettext("Anmeldung"),
                    gettext("Name"),
                    gettext("Tarif"),
                    gettext("angemeldet von"),
                    gettext("E-Mail"),
                    gettext("Telefon"),
                ]
            )
            for cell in wl[1]:
                cell.font = Font(bold=True)
            for place, reg in enumerate(waiting, start=1):
                for p in reg.participants.all():
                    if p.status != Participant.Status.ACTIVE:
                        continue
                    wl.append(
                        [
                            place,
                            safe_cell(reg.display_number),
                            safe_cell(p.name),
                            safe_cell(p.price_name),
                            safe_cell(reg.name),
                            safe_cell(reg.email),
                            safe_cell(reg.phone),
                        ]
                    )
        if health:
            record(
                self.org,
                request.user,
                "update",
                event,
                {"Teilnehmerliste": [None, "mit Gesundheitsangaben"]},
            )
        out = io.BytesIO()
        wb.save(out)
        response = HttpResponse(
            out.getvalue(),
            content_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        )
        response["Content-Disposition"] = 'attachment; filename="teilnehmende.xlsx"'
        return response

    @staticmethod
    def _extra_cells(reg, p, addons, questions, minors: bool, health: bool) -> list:
        booked = {b.choice.addon_id: b for b in p.bookings.all()}
        booked.update(
            {b.choice.addon_id: b for b in reg.bookings.all() if b.participant_id is None}
        )
        cells = []
        for a in addons:
            b = booked.get(a.pk)
            cells.append(safe_cell(b.choice.name if b else ""))
        for q in questions:
            source = p.answers if q.per == ex.Per.PERSON else reg.answers
            value = (source or {}).get(str(q.pk), "")
            if isinstance(value, bool):
                value = gettext("ja") if value else gettext("nein")
            cells.append(safe_cell(str(value)))
        if minors:
            cells.append(
                safe_cell(
                    "; ".join(
                        ", ".join(x for x in (g.get("name"), g.get("phone"), g.get("email")) if x)
                        for g in p.guardians or []
                    )
                )
            )
        if health:
            cells.append(safe_cell(p.health))
        return cells


# --- Sammelanmeldung der Vereine beim Dachverband (A8) ---


class ClubPersonIn(serializers.Serializer):
    membership_id = serializers.IntegerField()
    price_id = serializers.IntegerField()


class ClubRegistrationIn(serializers.Serializer):
    persons = ClubPersonIn(many=True)
    note = serializers.CharField(max_length=500, required=False, allow_blank=True, default="")
    terms_accepted = serializers.BooleanField(required=False, default=False)


class ClubCancelIn(serializers.Serializer):
    participants = serializers.ListField(
        child=serializers.IntegerField(), required=False, default=list, max_length=100
    )


class _ClubRegistrationMixin(OrgCalendarMixin):
    """Der Verein meldet Mitglieder zu einem Termin seines Dachverbands. Die Anmeldung liegt
    beim Dachverband; der Verein sieht nur seine eigenen."""

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if self.viewer.kind != "org" or self.org.type != Organization.Type.CLUB:
            raise NotFound()
        if REGISTRATIONS_EDIT not in self.viewer.perms or MEMBERS_VIEW not in self.viewer.perms:
            raise PermissionDenied(gettext("Dafür fehlt dir die Berechtigung."))

    def federation_setup(self, pk: int):
        from core.tenancy import tenant_context
        from events.services import federation_of

        event = self.visible_event(pk)
        fed = federation_of(self.org)
        if fed is None or event.organization_id != fed.pk or not services.module_on(fed):
            raise NotFound()
        with tenant_context(fed.pk):
            setup = services.setup_of(event)
        if setup is None or not setup.club_registration:
            raise NotFound(gettext("Zu diesem Termin gibt es keine Sammelanmeldung."))
        return event, fed, setup

    def payload(self, event, fed, setup) -> dict:
        from core.tenancy import tenant_context

        with tenant_context(fed.pk):
            regs = (
                Registration.objects.filter(setup=setup, club=self.org)
                .select_related("invoice", "fee_invoice", "setup__event")
                .prefetch_related("participants__bookings__choice", "bookings__choice")
                .order_by("created_at", "pk")
            )
            return {
                "event_id": event.pk,
                "federation": fed.name,
                "offer": services.offer_data(setup),
                "max_persons": services.MAX_CLUB_PERSONS,
                "registered_members": sorted(services.registered_club_members(setup, self.org)),
                "registrations": [registration_data(r, full=False) for r in regs],
            }


class ClubRegistrationView(_ClubRegistrationMixin, APIView):
    """GET Angebot und eigene Sammelanmeldungen · POST ``{persons: [{membership_id, price_id}],
    note}``: Mitglieder anmelden; die Rechnung geht an den Verein."""

    def get(self, request, pk: int, **kwargs):
        return Response(self.payload(*self.federation_setup(pk)))

    def post(self, request, pk: int, **kwargs):
        from core.tenancy import tenant_context

        event, fed, setup = self.federation_setup(pk)
        data = ClubRegistrationIn(data=request.data)
        data.is_valid(raise_exception=True)
        v = data.validated_data
        ids = [p["membership_id"] for p in v["persons"]]
        members = {
            m.pk: m
            for m in Membership.objects.filter(
                pk__in=ids, organization=self.org, purged_at__isnull=True
            ).select_related("person")
        }
        with tenant_context(fed.pk):
            prices = {p.pk: p for p in setup.prices.all()}
            persons = []
            for p in v["persons"]:
                member = members.get(p["membership_id"])
                if member is None:
                    raise serializers.ValidationError(gettext("Unbekanntes Mitglied."))
                price = prices.get(p["price_id"])
                if price is None:
                    raise serializers.ValidationError(gettext("Bitte einen gültigen Tarif wählen."))
                persons.append(
                    services.PersonInput(
                        membership=None,
                        name=member.person.display_name,
                        birth_date=member.person.birth_date,
                        price=price,
                        club_member_id=member.pk,
                    )
                )
            with transaction.atomic():
                reg = services.register(
                    setup,
                    persons,
                    booker=None,
                    name=self.org.name,
                    email=request.user.email or "",
                    note=v["note"],
                    source=Registration.Source.CLUB,
                    user=request.user,
                    terms_accepted=v["terms_accepted"],
                    club=self.org,
                )
        record(
            self.org,
            request.user,
            "update",
            event,
            {"Sammelanmeldung": [None, f"{reg.display_number}: {len(persons)} Personen"]},
        )
        return Response(self.payload(event, fed, setup), status=status.HTTP_201_CREATED)


class ClubOffersView(_ClubRegistrationMixin, APIView):
    """GET: kommende Termine des Dachverbands mit Sammelanmeldung und wie viele Personen der
    Verein dazu gemeldet hat (unter Meldungen, Anmeldung A8)."""

    def get(self, request, **kwargs):
        from core.tenancy import tenant_context
        from events.services import federation_of

        fed = federation_of(self.org)
        if fed is None or not services.module_on(fed):
            return Response({"federation": "", "offers": []})
        visible = set(self.viewer.events().values_list("pk", flat=True))
        since = timezone.now() - datetime.timedelta(days=1)
        out = []
        with tenant_context(fed.pk):
            setups = (
                RegistrationSetup.objects.filter(
                    organization=fed,
                    club_registration=True,
                    event__starts_at__gte=since,
                    event__is_cancelled=False,
                )
                .select_related("event")
                .order_by("event__starts_at", "pk")
            )
            for setup in setups:
                if setup.event_id not in visible:
                    continue
                value = services.state(setup)
                out.append(
                    {
                        "event_id": setup.event_id,
                        "title": setup.event.title,
                        "starts_at": setup.event.starts_at,
                        "closes_at": setup.closes_at,
                        "state": value,
                        "state_text": services.state_text(setup, value),
                        "persons": len(services.registered_club_members(setup, self.org)),
                    }
                )
        return Response({"federation": fed.name, "offers": out})


class ClubCancelView(_ClubRegistrationMixin, APIView):
    """POST ``{participants?}``: eigene Sammelanmeldung (oder einzelne Personen) abmelden, bis
    zum Anmeldeschluss wie im Mitgliederbereich."""

    def post(self, request, pk: int, reg_id: int, **kwargs):
        from core.tenancy import tenant_context

        event, fed, setup = self.federation_setup(pk)
        data = ClubCancelIn(data=request.data)
        data.is_valid(raise_exception=True)
        with tenant_context(fed.pk):
            reg = Registration.objects.filter(setup=setup, club=self.org, pk=reg_id).first()
            if reg is None:
                raise NotFound()
            if not services.member_may_cancel(reg):
                raise PermissionDenied(
                    gettext("Abmelden geht nur bis zum Anmeldeschluss, danach beim Veranstalter.")
                )
            with transaction.atomic():
                services.cancel(
                    reg,
                    user=request.user,
                    by_member=True,
                    participants=data.validated_data["participants"] or None,
                )
        return Response(self.payload(event, fed, setup))


# --- Mitgliederbereich und Apps ---


class MemberRegistrationIn(serializers.Serializer):
    persons = PersonIn(many=True)
    addons = serializers.DictField(
        child=serializers.IntegerField(allow_null=True), required=False, default=dict
    )
    answers = serializers.DictField(required=False, default=dict)
    health_consent = serializers.BooleanField(default=False)
    note = serializers.CharField(max_length=500, required=False, allow_blank=True, default="")
    terms_accepted = serializers.BooleanField(default=False)
    app = serializers.BooleanField(default=False)


class _PortalRegistrationMixin(PortalCalendarMixin):
    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not services.module_on(self.viewer.org):
            raise NotFound()

    def member(self) -> Membership:
        return Membership.objects.select_related("person", "organization").get(
            pk=self.viewer.membership_id
        )

    def own_members(self, reg: Registration) -> set[int] | None:
        if not hasattr(self, "_family_ids"):
            self._family_ids = family_ids(self.viewer.membership_id)
        return own_members_of(self.viewer.membership_id, reg, self._family_ids)

    def mine(self, setup):
        member_id = self.viewer.membership_id
        return (
            Registration.objects.filter(setup=setup)
            .filter(models_q_member(member_id))
            .distinct()
            .select_related("invoice", "fee_invoice", "setup__event")
            .prefetch_related("participants__bookings__choice", "bookings__choice")
            .order_by("-created_at", "-pk")
        )

    def payload(self, event, setup) -> dict:
        member = self.member()
        family = services.family_of(member)
        taken = services.registered_memberships(setup)
        start = services.first_day(setup)
        return {
            "event_id": event.pk,
            "offer": services.offer_data(setup),
            "can_cancel": services.member_can_cancel(setup),
            "persons": [
                {
                    "membership_id": m.pk,
                    "name": m.person.display_name,
                    "self": m.pk == member.pk,
                    "registered": m.pk in taken,
                    "has_birth_date": m.person.birth_date is not None,
                    # unter 18 am ersten Tag: Erziehungsberechtigte nötig (F13)
                    "minor": ex.needs_guardian(setup, m.person.birth_date, start),
                }
                for m in [member, *family]
            ],
            "mine": [
                registration_data(r, full=False, own_members=self.own_members(r))
                for r in self.mine(setup)
            ],
        }


def models_q_member(member_id: int):
    from django.db.models import Q

    return Q(membership_id=member_id) | Q(participants__membership_id=member_id)


def family_ids(member_id: int) -> set[int]:
    """Die eigene Mitgliedschaft und die der eigenen Familie (Eltern sehen so die Zeilen
    ihrer Kinder)."""
    member = Membership.objects.filter(pk=member_id).first()
    family = services.family_of(member) if member is not None else []
    return {member_id, *(m.pk for m in family)}


def own_members_of(member_id: int, reg: Registration, family: set[int]) -> set[int] | None:
    """None: Das Mitglied hat selbst gebucht und sieht die ganze Anmeldung. Sonst die
    Mitgliedschaften, deren Zeilen es sehen darf."""
    return None if reg.membership_id == member_id else family


class MemberRegistrationView(_PortalRegistrationMixin, APIView):
    """GET Angebot, eigene Anmeldungen, Familie · POST verbindlich anmelden."""

    def get(self, request, pk: int, **kwargs):
        event = self.visible_event(pk)
        setup = services.setup_of(event)
        if setup is None:
            raise NotFound(gettext("Zu diesem Termin gibt es keine Anmeldung."))
        return Response(self.payload(event, setup))

    def post(self, request, pk: int, **kwargs):
        event = self.visible_event(pk)
        setup = services.setup_of(event)
        if setup is None:
            raise NotFound(gettext("Zu diesem Termin gibt es keine Anmeldung."))
        data = MemberRegistrationIn(data=request.data)
        data.is_valid(raise_exception=True)
        v = data.validated_data
        member = self.member()
        allowed = {member.pk, *(m.pk for m in services.family_of(member))}
        persons = _person_inputs(setup, v["persons"], allowed_members=allowed)
        with transaction.atomic():
            reg = services.register(
                setup,
                persons,
                booker=member,
                note=v["note"],
                source=Registration.Source.APP if v["app"] else Registration.Source.MEMBER,
                user=request.user,
                terms_accepted=v["terms_accepted"],
                extras=_extras(v),
                health_consent=v["health_consent"],
                **_contact(member),
            )
            record(
                self.viewer.org,
                request.user,
                "update",
                event,
                {f"Anmeldung {reg.display_number}": [None, reg.name]},
            )
        return Response(self.payload(event, setup), status=status.HTTP_201_CREATED)


class MemberTicketsView(_PortalRegistrationMixin, APIView):
    """GET: Eintrittskarten einer eigenen Anmeldung (oder einer, bei der man dabei ist) (A6)."""

    def get(self, request, pk: int, reg_id: int, **kwargs):
        event = self.visible_event(pk)
        setup = services.setup_of(event)
        if setup is None:
            raise NotFound()
        reg = self.mine(setup).filter(pk=reg_id).first()
        if reg is None:
            raise NotFound()
        return tickets_response(reg, self.own_members(reg))


class MemberCancelView(_PortalRegistrationMixin, APIView):
    """GET Vorschau der Stornogebühr (?participants=1,2) · POST abmelden (ganz oder einzeln)."""

    def own(self, pk: int, reg_id: int):
        event = self.visible_event(pk)
        setup = services.setup_of(event)
        if setup is None:
            raise NotFound()
        reg = Registration.objects.filter(
            setup=setup, pk=reg_id, membership_id=self.viewer.membership_id
        ).first()
        if reg is None:
            raise NotFound()
        return event, setup, reg

    def get(self, request, pk: int, reg_id: int, **kwargs):
        _event, _setup, reg = self.own(pk, reg_id)
        return Response(_quote(reg, request.query_params.get("participants")))

    def post(self, request, pk: int, reg_id: int, **kwargs):
        event, setup, reg = self.own(pk, reg_id)
        ids = request.data.get("participants") if isinstance(request.data, dict) else None
        if ids is not None and (
            not isinstance(ids, list) or not all(isinstance(x, int) for x in ids)
        ):
            raise serializers.ValidationError(
                gettext("Bitte die Personen wählen, die abgemeldet werden.")
            )
        with transaction.atomic():
            label = _cancel_label(reg, ids)
            services.cancel(reg, user=request.user, by_member=True, participants=ids or None)
            record(
                self.viewer.org,
                request.user,
                "update",
                event,
                {f"Anmeldung {reg.display_number}": [reg.name, label]},
            )
        return Response(self.payload(event, setup))


class MemberSubstituteView(_PortalRegistrationMixin, APIView):
    """POST: Ersatzperson (Familie oder Gast mit Namen), wenn der Termin es erlaubt."""

    def post(self, request, pk: int, reg_id: int, participant_id: int, **kwargs):
        event = self.visible_event(pk)
        setup = services.setup_of(event)
        if setup is None:
            raise NotFound()
        reg = Registration.objects.filter(
            setup=setup, pk=reg_id, membership_id=self.viewer.membership_id
        ).first()
        if reg is None:
            raise NotFound()
        data = SubstituteIn(data=request.data)
        data.is_valid(raise_exception=True)
        member = self.member()
        allowed = {member.pk, *(m.pk for m in services.family_of(member))}
        with transaction.atomic():
            change = _substitute(
                self.viewer.org,
                reg,
                participant_id,
                data.validated_data,
                request.user,
                allowed=allowed,
                by_member=True,
            )
            record(self.viewer.org, request.user, "update", event, change)
        return Response(self.payload(event, setup))


class MemberRegistrationsView(PortalCalendarMixin, APIView):
    """Alle eigenen Anmeldungen (Mitgliederbereich, Apps)."""

    def get(self, request, **kwargs):
        if not services.module_on(self.viewer.org):
            raise NotFound()
        family = family_ids(self.viewer.membership_id)
        regs = (
            Registration.objects.filter(models_q_member(self.viewer.membership_id))
            .filter(setup__event__in=self.viewer.events())
            .distinct()
            .select_related("invoice", "setup__event")
            .prefetch_related("participants__bookings__choice", "bookings__choice")
            .order_by("-setup__event__starts_at", "-pk")
        )
        return Response(
            {
                "items": [
                    {
                        **registration_data(
                            r,
                            full=False,
                            own_members=own_members_of(self.viewer.membership_id, r, family),
                        ),
                        "event": {
                            "id": r.setup.event_id,
                            "title": r.setup.event.title,
                            "starts_at": r.setup.event.starts_at,
                        },
                    }
                    for r in regs
                ]
            }
        )
