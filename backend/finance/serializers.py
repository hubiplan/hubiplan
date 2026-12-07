from __future__ import annotations

from decimal import Decimal

from django.db.models import Q
from django.utils.translation import gettext, gettext_lazy
from rest_framework import serializers

from access.api_base import ModelCleanMixin
from members.models import Membership
from organizations.models import Department

from . import grants, rechnungen
from .models import Account, Booking, Category, Earmark, Grant, Project, ProjectSeries, Receipt


class AccountSerializer(ModelCleanMixin, serializers.ModelSerializer):
    kind_label = serializers.CharField(source="get_kind_display", read_only=True)
    balance = serializers.SerializerMethodField()
    planned_balance = serializers.SerializerMethodField()
    booking_count = serializers.SerializerMethodField()

    class Meta:
        model = Account
        fields = [
            "id",
            "name",
            "kind",
            "kind_label",
            "iban",
            "bic",
            "bank_name",
            "opening_balance",
            "opening_date",
            "is_active",
            "position",
            "datev_account",
            "balance",
            "planned_balance",
            "booking_count",
        ]

    def get_balance(self, obj) -> str:
        balances = self.context.get("balances") or {}
        value = balances.get(obj.pk)
        if value is None:
            from .services import balance

            value = balance(obj)
        return f"{value:.2f}"

    def get_planned_balance(self, obj) -> str | None:
        """Bestand mit vorgemerkten Buchungen (Datum in der Zukunft); None, wenn gleich."""
        all_dates = self.context.get("balances_all") or {}
        value = all_dates.get(obj.pk)
        if value is None:
            from .services import balance

            value = balance(obj, all_dates=True)
        today = self.get_balance(obj)
        planned = f"{value:.2f}"
        return None if planned == today else planned

    def get_booking_count(self, obj) -> int:
        # In Listen als Annotation (PERF-02), sonst einzeln
        if hasattr(obj, "n_out"):
            return obj.n_out + obj.n_in
        return obj.bookings.count() + obj.incoming_transfers.count()

    def validate_datev_account(self, value):
        return _datev_number(value)

    def validate_iban(self, value):
        return value.replace(" ", "").upper()

    def validate_bic(self, value):
        return value.replace(" ", "").upper()

    def validate_name(self, value):
        org = self.context["org"]
        qs = Account.objects.filter(organization=org, name__iexact=value)
        if self.instance:
            qs = qs.exclude(pk=self.instance.pk)
        if qs.exists():
            raise serializers.ValidationError(gettext("Ein Konto mit diesem Namen gibt es schon."))
        return value

    def validate(self, attrs):
        if self.instance and self.get_booking_count(self.instance):
            # Auch eingehende Umbuchungen zählen (Konto ist dort Ziel)
            first = (
                Booking.objects.filter(organization=self.instance.organization)
                .filter(Q(account=self.instance) | Q(to_account=self.instance))
                .order_by("date")
                .first()
            )
            new_date = attrs.get("opening_date")
            if first and new_date and new_date > first.date:
                raise serializers.ValidationError(
                    {"opening_date": gettext("Es gibt schon Buchungen vor diesem Stichtag.")}
                )
        return super().validate(attrs)


class CategorySerializer(serializers.ModelSerializer):
    def validate(self, attrs):
        if self.instance and self.instance.bookings.filter(frozen=False).exists():
            if any(
                key in attrs and attrs[key] != getattr(self.instance, key)
                for key in ("name", "kind", "tax_area", "donations")
            ):
                raise serializers.ValidationError(
                    gettext(
                        "Gebuchte Kategorien bleiben erhalten. Bitte eine neue Kategorie anlegen."
                    )
                )
        return attrs

    kind_label = serializers.CharField(source="get_kind_display", read_only=True)
    tax_area_label = serializers.CharField(source="get_tax_area_display", read_only=True)
    booking_count = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = [
            "id",
            "name",
            "kind",
            "kind_label",
            "tax_area",
            "donations",
            "artist_fees",
            "datev_account",
            "vat_rate",
            "tax_area_label",
            "is_active",
            "booking_count",
        ]

    def get_booking_count(self, obj) -> int:
        if hasattr(obj, "n_bookings"):
            return obj.n_bookings
        return obj.bookings.count()

    def validate_name(self, value):
        org = self.context["org"]
        qs = Category.objects.filter(organization=org, name__iexact=value)
        if self.instance:
            qs = qs.exclude(pk=self.instance.pk)
        if qs.exists():
            raise serializers.ValidationError(
                gettext("Eine Kategorie mit diesem Namen gibt es schon.")
            )
        return value

    def validate_datev_account(self, value):
        return _datev_number(value)

    def validate_tax_area(self, value):
        if value and not self.context["org"].tax_areas_on:
            return ""
        return value


class ReceiptSerializer(serializers.ModelSerializer):
    class Meta:
        model = Receipt
        fields = [
            "id",
            "name",
            "content_type",
            "size",
            "created_at",
            "hidden_at",
            "hidden_reason",
            "einvoice",
        ]


class OrgRelatedField(serializers.PrimaryKeyRelatedField):
    """Nur Objekte der eigenen Organisation zulassen."""

    # Statt „Ungültiger pk …“: Die App zeigt die Meldung an abgelehnten Entwürfen (z. B. wenn
    # eine Kategorie inzwischen gelöscht wurde).
    default_error_messages = {
        "does_not_exist": gettext_lazy("Diese Auswahl gibt es nicht mehr. Bitte neu wählen."),
    }

    def get_queryset(self):
        return self.queryset.model.objects.filter(organization=self.context["org"])


class SplitPartSerializer(serializers.Serializer):
    """Ein Teil einer Splitbuchung."""

    category = OrgRelatedField(queryset=Category.objects.none())
    amount = serializers.DecimalField(max_digits=12, decimal_places=2, min_value=Decimal("0.01"))
    project = OrgRelatedField(queryset=Project.objects.none(), allow_null=True, required=False)
    text = serializers.CharField(max_length=200, allow_blank=True, required=False)


class BookingSerializer(ModelCleanMixin, serializers.ModelSerializer):
    kind_label = serializers.CharField(source="get_kind_display", read_only=True)
    display_number = serializers.CharField(read_only=True)
    account = OrgRelatedField(queryset=Account.objects.none())
    to_account = OrgRelatedField(queryset=Account.objects.none(), allow_null=True, required=False)
    category = OrgRelatedField(queryset=Category.objects.none(), allow_null=True, required=False)
    membership = OrgRelatedField(
        queryset=Membership.objects.none(), allow_null=True, required=False
    )
    department = OrgRelatedField(
        queryset=Department.objects.none(), allow_null=True, required=False
    )
    project = OrgRelatedField(queryset=Project.objects.none(), allow_null=True, required=False)
    project_name = serializers.CharField(source="project.name", read_only=True, default=None)
    # Geschäftspartner (konzepte/geschaeftspartner.md, P2)
    partner = OrgRelatedField(
        queryset=rechnungen.partner_model().objects.none(), allow_null=True, required=False
    )
    partner_name = serializers.CharField(source="partner.name", read_only=True, default=None)
    earmark = OrgRelatedField(queryset=Earmark.objects.none(), allow_null=True, required=False)
    earmark_name = serializers.CharField(source="earmark.name", read_only=True, default=None)
    grant = OrgRelatedField(queryset=Grant.objects.none(), allow_null=True, required=False)
    grant_name = serializers.CharField(source="grant.name", read_only=True, default=None)
    account_name = serializers.CharField(source="account.name", read_only=True)
    to_account_name = serializers.CharField(source="to_account.name", read_only=True, default=None)
    category_name = serializers.CharField(source="category_label", read_only=True, default=None)
    tax_area = serializers.CharField(source="tax_area_value", read_only=True, default="")
    member_name = serializers.SerializerMethodField()
    department_name = serializers.CharField(
        source="department.display_name", read_only=True, default=None
    )
    receipts = ReceiptSerializer(many=True, read_only=True)
    invoice = serializers.SerializerMethodField()
    # Festschreibung und Storno (GoBD)
    fixed = serializers.SerializerMethodField()
    deletable = serializers.SerializerMethodField()
    cancels = serializers.SerializerMethodField()
    cancelled_by = serializers.SerializerMethodField()
    split = serializers.SerializerMethodField()

    class Meta:
        model = Booking
        fields = [
            "id",
            "year",
            "number",
            "display_number",
            "date",
            "kind",
            "kind_label",
            "amount",
            "account",
            "account_name",
            "to_account",
            "to_account_name",
            "category",
            "category_name",
            "tax_area",
            "text",
            "reference",
            "counterparty",
            "partner",
            "partner_name",
            "membership",
            "member_name",
            "department",
            "department_name",
            "project",
            "project_name",
            "receipts",
            "invoice",
            "created_at",
            "fixed",
            "deletable",
            "cancels",
            "cancel_reason",
            "cancelled_by",
            "split",
            "allowance",
            "artist_fee",
            "earmark",
            "earmark_name",
            "grant",
            "grant_name",
            "vat_rate",
            "input_tax_share",
            "version",
        ]
        read_only_fields = ["year", "cancel_reason", "version"]
        extra_kwargs = {"number": {"required": False, "min_value": 1}}

    def get_invoice(self, obj) -> dict | None:
        """Zahlungseingang zu einer Rechnung (Beiträge), falls die Buchung daraus stammt."""
        payment = getattr(obj, "payment", None)
        if payment is None:
            return None
        return {"id": payment.invoice_id, "number": payment.invoice.display_number}

    def _year_closed(self, obj) -> bool:
        """Abgeschlossenes Geschäftsjahr; je Antwort und Jahr nur einmal gefragt."""
        from . import services

        cache = self.root.__dict__.setdefault("_closed_years", {})
        key = (obj.organization_id, obj.year)
        if key not in cache:
            cache[key] = services.is_closed(obj.organization, obj.year)
        return cache[key]

    def get_fixed(self, obj) -> bool:
        from . import services

        # Im abgeschlossenen Jahr lässt sich nichts mehr ändern, auch nicht am Tag der Erfassung
        return bool(services.fixed_reason(obj)) or self._year_closed(obj)

    def get_deletable(self, obj) -> bool:
        from . import services

        return services.deletable(obj) and not self._year_closed(obj)

    def get_cancels(self, obj) -> dict | None:
        if not obj.cancels_id:
            return None
        return {"id": obj.cancels_id, "number": obj.cancels.display_number}

    def get_cancelled_by(self, obj) -> dict | None:
        try:
            counter = obj.cancellation
        except Booking.DoesNotExist:
            return None
        return {
            "id": counter.pk,
            "number": counter.display_number,
            "reason": counter.cancel_reason,
            "date": counter.date,
        }

    def get_split(self, obj) -> dict | None:
        """Splitbuchung: Kopf und Teile mit Nummern; None, wenn nicht aufgeteilt."""
        lead = obj.split_of if obj.split_of_id else obj
        parts = list(lead.split_parts.all())
        if not parts:
            return None
        return {
            "lead": {"id": lead.pk, "number": lead.display_number},
            "parts": [
                {"id": p.pk, "number": p.display_number, "amount": f"{p.amount:.2f}"} for p in parts
            ],
            "is_lead": lead.pk == obj.pk,
        }

    def get_member_name(self, obj) -> str | None:

        # Zahlung im Arbeitsbereich einer Untereinheit: Mitglied liegt darüber
        membership = rechnungen.rechnungen().visible_membership(obj)
        if membership is None:
            return None
        p = membership.person
        return f"{p.last_name}, {p.first_name}"

    def validate_counterparty(self, value):
        return " ".join(value.split())

    def validate(self, attrs):
        org = self.context["org"]
        kind = attrs.get("kind", self.instance.kind if self.instance else None)
        if kind == Booking.Kind.TRANSFER:
            attrs["project"] = None  # Umbuchungen gehören zu keiner Veranstaltung
            attrs["counterparty"] = ""
            attrs["partner"] = None
        partner = attrs.get("partner")
        if partner is not None and not attrs.get(
            "counterparty", self.instance.counterparty if self.instance else ""
        ):
            # Ohne eigenen Freitext steht der Name des Partners an der Buchung
            attrs["counterparty"] = partner.name[:200]
        new_category = attrs.get("category")
        if (
            new_category is not None
            and not new_category.is_active
            and (not self.instance or self.instance.category_id != new_category.pk)
        ):
            # Im Browser steht eine archivierte Kategorie nicht mehr zur Wahl; ein Entwurf aus
            # der App kann sie noch tragen. Bestehende Buchungen behalten ihre Kategorie.
            raise serializers.ValidationError(
                {"category": gettext("Diese Kategorie ist archiviert. Bitte eine andere wählen.")}
            )
        new_earmark = attrs.get("earmark")
        if (
            new_earmark is not None
            and not new_earmark.is_active
            and (not self.instance or self.instance.earmark_id != new_earmark.pk)
        ):
            raise serializers.ValidationError(
                {"earmark": gettext("Diese Zweckbindung ist archiviert.")}
            )
        new_grant = attrs.get("grant")
        if new_grant is not None and (not self.instance or self.instance.grant_id != new_grant.pk):
            grants.check_assignable(self.context["org"], new_grant)
        if attrs.get("artist_fee") and (not self.instance or not self.instance.artist_fee):
            from access.modules import module_on

            if not module_on(org, "tax"):
                raise serializers.ValidationError(
                    {
                        "artist_fee": gettext(
                            "Die Künstlersozialabgabe gehört zum Modul Steuern & Gemeinnützigkeit."
                        )
                    }
                )
        if attrs.get("allowance") and (
            not self.instance or attrs["allowance"] != self.instance.allowance
        ):
            from access.modules import module_on

            if not module_on(org, "tax"):
                raise serializers.ValidationError(
                    {
                        "allowance": gettext(
                            "Aufwandsvergütungen gehören zum Modul Steuern & Gemeinnützigkeit."
                        )
                    }
                )
        # Umsatzsteuer: ohne Angabe gilt bei neuen Buchungen die Vorgabe der Kategorie
        if self.instance is None and "vat_rate" not in self.initial_data:
            category = attrs.get("category")
            attrs["vat_rate"] = category.vat_rate if category else ""
        if kind == Booking.Kind.TRANSFER:
            attrs["vat_rate"] = ""
        if (
            self.instance
            and "date" in attrs
            and org.fiscal_year_of(attrs["date"]) != self.instance.year
        ):
            raise serializers.ValidationError(
                {
                    "date": gettext(
                        "Das Geschäftsjahr einer Buchung lässt sich nicht ändern. Bitte die "
                        "Buchung stornieren und neu anlegen."
                    )
                }
            )
        number = attrs.get("number")
        if number is not None:
            if self.instance is None:
                attrs.pop("number")  # neue Buchungen werden fortlaufend nummeriert
            elif number != self.instance.number:
                taken = Booking.objects.filter(
                    organization=org, year=self.instance.year, number=number
                ).exclude(pk=self.instance.pk)
                if taken.exists():
                    raise serializers.ValidationError(
                        {"number": gettext("Diese Nummer ist im Geschäftsjahr schon vergeben.")}
                    )
        return super().validate(attrs)


class ProjectSeriesSerializer(serializers.ModelSerializer):
    project_count = serializers.IntegerField(read_only=True, default=0)

    class Meta:
        model = ProjectSeries
        fields = ["id", "name", "project_count"]

    def validate_name(self, value):
        value = value.strip()
        org = self.context["org"]
        qs = ProjectSeries.objects.filter(organization=org, name__iexact=value)
        if self.instance:
            qs = qs.exclude(pk=self.instance.pk)
        if qs.exists():
            raise serializers.ValidationError(gettext("Eine Reihe mit diesem Namen gibt es schon."))
        return value


class ProjectSerializer(ModelCleanMixin, serializers.ModelSerializer):
    status_label = serializers.CharField(source="get_status_display", read_only=True)
    department = OrgRelatedField(
        queryset=Department.objects.none(), allow_null=True, required=False
    )
    department_name = serializers.CharField(
        source="department.display_name", read_only=True, default=None
    )
    series = OrgRelatedField(queryset=ProjectSeries.objects.none(), allow_null=True, required=False)
    series_name = serializers.CharField(source="series.name", read_only=True, default=None)
    income = serializers.SerializerMethodField()
    expense = serializers.SerializerMethodField()
    result = serializers.SerializerMethodField()
    booking_count = serializers.SerializerMethodField()
    event_count = serializers.IntegerField(read_only=True, default=0)

    class Meta:
        model = Project
        fields = [
            "id",
            "name",
            "starts_on",
            "ends_on",
            "description",
            "status",
            "status_label",
            "department",
            "department_name",
            "series",
            "series_name",
            "income",
            "expense",
            "result",
            "booking_count",
            "event_count",
            "plan_income",
            "plan_expense",
            "version",
        ]
        extra_kwargs = {
            "plan_income": {"min_value": Decimal("0")},
            "plan_expense": {"min_value": Decimal("0")},
        }

    def _totals(self, obj) -> dict:
        cache = self.context.setdefault("totals", {})
        if obj.pk not in cache:
            from .projects import totals

            cache.update(totals([obj.pk]))
        return cache[obj.pk]

    def get_income(self, obj) -> str:
        return f"{self._totals(obj)['income']:.2f}"

    def get_expense(self, obj) -> str:
        return f"{self._totals(obj)['expense']:.2f}"

    def get_result(self, obj) -> str:
        return f"{self._totals(obj)['result']:.2f}"

    def get_booking_count(self, obj) -> int:
        return self._totals(obj)["booking_count"]

    def validate_name(self, value):
        return value.strip()


def _datev_number(value: str) -> str:
    value = (value or "").strip()
    if value and (not value.isdigit() or len(value) > 9):
        raise serializers.ValidationError(gettext("Bitte nur Ziffern (höchstens 9)."))
    return value
