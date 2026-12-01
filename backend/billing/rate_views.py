"""Einstellungen der Rechnungen und Beitragssätze."""

from __future__ import annotations

from django.db import transaction
from django.db.models import F
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers, viewsets
from rest_framework.response import Response
from rest_framework.views import APIView

from access.catalog import BILLING_EDIT
from audit.log import diff, record, snapshot
from finance.models import Account, Category
from members.models import MemberType
from organizations.models import Department, Organization
from organizations.terms import department_terms

from . import member_einvoice, services, units
from .models import (
    AgeRate,
    FeeRate,
    Rhythm,
    SizeRate,
)
from .serializers import (
    AgeRateSerializer,
    BillingSettingsSerializer,
    SizeRateSerializer,
)
from .views import (
    BillingMixin,
)


class BillingSettingsView(BillingMixin, APIView):
    def _iban(self, cfg) -> str:
        """IBAN des Beitragskontos, sonst die des einzigen Kontos mit IBAN."""
        if cfg.account_id and cfg.account.iban:
            return cfg.account.iban.replace(" ", "").upper()
        ibans = [
            a.iban for a in Account.objects.filter(organization=self.org, is_active=True) if a.iban
        ]
        return ibans[0].replace(" ", "").upper() if len(ibans) == 1 else ""

    def data(self):
        cfg = services.settings_for(self.org)
        today = timezone.localdate()
        year = self.org.fiscal_year_of(today)
        return {
            **BillingSettingsSerializer(cfg, context={"org": self.org}).data,
            "rhythms": [{"value": v, "label": label} for v, label in Rhythm.choices],
            "accounts": [
                {"id": a.pk, "name": a.name, "kind": a.kind, "has_iban": bool(a.iban)}
                for a in Account.objects.filter(organization=self.org, is_active=True)
            ],
            "categories": [
                {"id": c.pk, "name": c.name}
                for c in Category.objects.filter(organization=self.org, is_active=True)
                if c.allows("income")
            ],
            "current_year": year,
            # Vorbelegung des Rechnungsstellers einer Leistungsrechnung (Anschrift, Kontakt,
            # Kennung, IBAN), so weit im Verein hinterlegt
            "einvoice_seller": member_einvoice.seller_suggestion(self.org, cfg),
            "einvoice_iban": self._iban(cfg),
            "years": [
                {"year": y, "label": self.org.fiscal_label(y)} for y in (year - 1, year, year + 1)
            ],
            "periods": {
                str(y): [
                    {
                        "index": p.index,
                        "label": p.label,
                        "start": p.start,
                        "end": p.end,
                    }
                    for p in services.periods(self.org, y, cfg.rhythm)
                ]
                for y in (year - 1, year, year + 1)
            },
            "org_type": self.org.type,
            "department_label": department_terms(self.org)["Sg"],
            "department_label_plural": department_terms(self.org)["Pl"],
            "department_terms": department_terms(self.org),
            "clubs": [
                {"id": c.pk, "name": c.display_name}
                for c in Organization.objects.filter(
                    parent=self.org, type=Organization.Type.CLUB, is_active=True
                ).order_by("name")
            ]
            if self.is_federation
            else [],
            # Für alle Einheiten gleich: wer Rechnungen bekommen kann
            "keeps_members": self.is_unit or self.org.keeps_members,
            "units": self._units(),
            "can_edit": BILLING_EDIT in self.org_permissions,
        }

    def _units(self) -> list[dict]:
        """Untereinheiten, an die Rechnungen gehen können."""
        if self.is_unit:
            return []
        if self.is_federation:
            qs = Organization.objects.filter(
                parent=self.org, type=Organization.Type.CLUB, is_active=True
            ).order_by("name")
            return [{"id": u.pk, "name": u.display_name} for u in qs]
        from organizations.tree import UnitTree

        tree = UnitTree.of(self.org.pk)
        by_id = {u.pk: u for u in Department.objects.filter(organization=self.org, is_active=True)}
        return [
            {"id": pk, "name": tree.path(pk) if tree.depth(pk) else by_id[pk].display_name}
            for pk in tree.ordered()
            if pk in by_id
        ]

    def get(self, request, org_id: int):
        return Response(self.data())

    @transaction.atomic
    def patch(self, request, org_id: int):
        cfg = services.settings_for(self.org)
        before = snapshot(cfg)
        ser = BillingSettingsSerializer(
            cfg, data=request.data, partial=True, context={"org": self.org}
        )
        ser.is_valid(raise_exception=True)
        ser.save()
        changes = diff(before, snapshot(cfg))
        if changes:
            record(self.org, request.user, "update", cfg, changes)
        return Response(self.data())


class BillingMembersView(BillingMixin, APIView):
    """Mitglieder einer Untereinheit als Rechnungsempfänger (Suche)."""

    allowed_org_types = (Organization.Type.UNIT,)

    def get(self, request, org_id: int):
        term = str(request.query_params.get("suche", "")).strip()
        if len(term) < 2:
            return Response([])
        return Response(units.search_members(self.org, term))


class FeeRatesView(BillingMixin, APIView):
    """Jahresbeitrag je Mitgliedsart: GET Liste, PUT [{member_type, amount|null}]."""

    allowed_org_types = (Organization.Type.CLUB,)

    def data(self):
        rates = {r.member_type_id: r.amount for r in FeeRate.objects.filter(organization=self.org)}
        return [
            {
                "member_type": t.pk,
                "name": t.name,
                "active": t.active,
                "amount": f"{rates[t.pk]:.2f}" if t.pk in rates else None,
            }
            for t in MemberType.objects.filter(organization=self.org, is_archived=False).order_by(
                "sort_order", "name"
            )
        ]

    def get(self, request, org_id: int):
        return Response(self.data())

    @transaction.atomic
    def put(self, request, org_id: int):
        items = request.data if isinstance(request.data, list) else []
        types = {t.pk: t for t in MemberType.objects.filter(organization=self.org)}
        for item in items:
            mt = types.get(item.get("member_type"))
            if mt is None:
                raise serializers.ValidationError(gettext("Unbekannte Mitgliedsart."))
            amount = item.get("amount")
            existing = FeeRate.objects.filter(member_type=mt).first()
            if amount in (None, ""):
                if existing:
                    record(
                        self.org,
                        request.user,
                        "delete",
                        existing,
                        {f"Beitrag {mt.name}": [f"{existing.amount:.2f}", None]},
                    )
                    existing.delete()
                continue
            field = serializers.DecimalField(max_digits=10, decimal_places=2, min_value=0)
            try:
                value = field.to_internal_value(amount)
            except serializers.ValidationError as exc:
                raise serializers.ValidationError({str(mt.pk): exc.detail}) from exc
            if existing is None:
                rate = FeeRate.objects.create(organization=self.org, member_type=mt, amount=value)
                record(
                    self.org,
                    request.user,
                    "create",
                    rate,
                    {f"Beitrag {mt.name}": [None, f"{value:.2f}"]},
                )
            elif existing.amount != value:
                record(
                    self.org,
                    request.user,
                    "update",
                    existing,
                    {f"Beitrag {mt.name}": [f"{existing.amount:.2f}", f"{value:.2f}"]},
                )
                existing.amount = value
                existing.save(update_fields=["amount"])
        return Response(self.data())


class AgeRateViewSet(BillingMixin, viewsets.ModelViewSet):
    allowed_org_types = BillingMixin.WITHOUT_UNITS
    serializer_class = AgeRateSerializer
    pagination_class = None

    def get_queryset(self):
        return AgeRate.objects.filter(organization=self.org).select_related("member_type")

    @transaction.atomic
    def perform_create(self, serializer):
        obj = serializer.save(organization=self.org)
        record(self.org, self.request.user, "create", obj, diff({}, snapshot(obj)))

    @transaction.atomic
    def perform_update(self, serializer):
        before = snapshot(serializer.instance)
        obj = serializer.save()
        record(self.org, self.request.user, "update", obj, diff(before, snapshot(obj)))

    @transaction.atomic
    def perform_destroy(self, instance):
        record(self.org, self.request.user, "delete", instance, diff(snapshot(instance), {}))
        instance.delete()


class SizeRateViewSet(AgeRateViewSet):
    """Staffel nach Größe für Organisationsmitglieder (J8c)."""

    serializer_class = SizeRateSerializer

    def get_queryset(self):
        return (
            SizeRate.objects.filter(organization=self.org)
            .select_related("member_type")
            .order_by(F("min_size").asc(nulls_first=True), "max_size", "name")
        )
