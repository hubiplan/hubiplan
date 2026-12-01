"""Finanzabläufe: gemeinsame Sperre mit Kasse, Originalbezüge und Freigaben."""

from decimal import Decimal

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers, viewsets
from rest_framework.exceptions import NotFound, PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import AuditMixin, OrgScopedMixin
from audit.log import record
from billing.einvoice_views import ElectronicInvoiceViewSet
from billing.models import Invoice
from billing.serializers import InvoiceDetailSerializer
from changes import idempotency
from finance.services import lock_bank_sources

from . import settlement_actions as actions
from .models import (
    FeeTemplate,
    MusicianClaim,
    Performance,
    PerformanceAccount,
)
from .settlement_actions import paid_amount, total
from .views import PerformanceViewSet


def money():
    return serializers.DecimalField(max_digits=12, decimal_places=2, min_value=0)


class AgreementInput(serializers.Serializer):
    fee = money()
    travel = money()
    extras = money()
    note = serializers.CharField(max_length=2000, allow_blank=True, default="")


class ClaimInput(serializers.Serializer):
    assignment = serializers.IntegerField(min_value=1)
    fee = money()
    allowance = money()
    expenses = money()
    attended = serializers.BooleanField()
    note = serializers.CharField(max_length=2000, allow_blank=True, default="")


class FeeTemplateInput(serializers.ModelSerializer):
    fee = money()
    allowance = money()

    class Meta:
        model = FeeTemplate
        fields = ["id", "name", "fee", "allowance", "active"]


class FeeTemplateViewSet(OrgScopedMixin, AuditMixin, viewsets.ModelViewSet):
    read_permission = "finance.view"
    write_permission = "finance.edit"
    allowed_org_types = ("club", "federation")
    serializer_class = FeeTemplateInput
    http_method_names = ["get", "post", "patch", "head", "options"]
    pagination_class = None

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not {"music", "finance"} <= set(self.org.enabled_modules):
            raise NotFound()
        if "music.view" not in self.org_permissions:
            raise PermissionDenied()

    def get_queryset(self):
        return FeeTemplate.objects.filter(organization=self.org).order_by("name", "pk")

    def get_create_kwargs(self):
        return {"organization": self.org}


class BatchClaimRow(serializers.Serializer):
    assignment = serializers.IntegerField(min_value=1)
    attended = serializers.BooleanField()


class BatchClaims(serializers.Serializer):
    template = serializers.IntegerField(min_value=1)
    rows = BatchClaimRow(many=True, allow_empty=False, max_length=500)


def personal_claim(claim):
    paid = paid_amount(claim)
    return {
        "id": claim.pk,
        "fee": str(claim.fee),
        "allowance": str(claim.allowance),
        "expenses": str(claim.expenses),
        "total": str(total(claim)),
        "status": claim.status,
        "paid": total(claim) > 0 and paid >= total(claim),
        "paid_amount": str(paid),
        "outstanding": str(max(Decimal(0), total(claim) - paid)),
    }


def account_data(account):
    claims = MusicianClaim.objects.filter(
        assignment__performance__in=account.performance.group()
    ).select_related("assignment__performance__event")
    rows = [
        {
            **personal_claim(row),
            "assignment": row.assignment_id,
            "performance": row.assignment.performance_id,
            "attended": row.attended,
            "note": row.note,
        }
        for row in claims.order_by("pk")
    ]
    payments = account.payments.select_related("booking").order_by("pk")
    expenses = sum(
        (row.booking.amount for row in payments if not hasattr(row.booking, "cancellation")),
        Decimal(0),
    )
    remuneration = sum((total(row) for row in claims if row.status == "approved"), Decimal(0))
    invoice = account.invoice
    revenue = (
        sum(
            (
                row.amount
                for row in invoice.payments.all()
                if not hasattr(row.booking, "cancellation")
            ),
            Decimal(0),
        )
        if invoice
        else Decimal(0)
    )
    if invoice:
        revenue += sum(
            (row.amount for row in invoice.advance_allocations.filter(active=True)), Decimal(0)
        )
    return {
        "id": account.pk,
        "performance": account.performance_id,
        "days": days_data(account.performance),
        "fee": str(account.fee),
        "travel": str(account.travel),
        "extras": str(account.extras),
        "note": account.note,
        "agreed": str(account.fee + account.travel + account.extras),
        "invoice": invoice.pk if invoice else None,
        "invoice_status": invoice.status if invoice else None,
        "invoiced": str(
            invoice.total if invoice and invoice.status not in ("draft", "cancelled") else 0
        ),
        "revenue": str(revenue),
        "remuneration": str(remuneration),
        "expenses": str(expenses),
        "result": str(revenue - expenses),
        "claims": rows,
        "previous_invoices": list(account.previous_invoices.values_list("invoice_id", flat=True)),
        "payments": [
            {
                "id": row.pk,
                "claim": row.claim_id,
                "booking": row.booking_id,
                "number": row.booking.display_number,
                "amount": str(row.booking.amount),
                "cancelled": hasattr(row.booking, "cancellation"),
            }
            for row in payments
        ],
    }


def days_data(performance):
    """Alle Tage eines Vertrags mit ihren Einteilungen (Issue #711)."""
    return [
        {
            "id": row.pk,
            "title": row.event.title,
            "starts_at": row.event.starts_at,
            "cancelled": row.event.is_cancelled,
        }
        for row in performance.group().select_related("event").order_by("event__starts_at", "pk")
    ]


class SettlementView(OrgScopedMixin, APIView):
    read_permission = "finance.view"
    write_permission = "finance.edit"
    allowed_org_types = ("club", "federation")

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not {"music", "finance", "events"} <= set(self.org.enabled_modules):
            raise NotFound()
        if not {"music.view", "events.view"} <= self.org_permissions:
            raise PermissionDenied()

    def account(self, pk):
        queryset = (
            Performance.objects.select_for_update()
            if self.request.method == "POST"
            else Performance.objects.all()
        )
        performance = get_object_or_404(queryset, pk=pk, organization=self.org)
        if not PerformanceViewSet.visible(self, performance):
            raise NotFound()
        if performance.main_id:
            # Issue #711: Vertrag und Abrechnung führt der Hauptauftritt für alle Tage
            performance = get_object_or_404(queryset, pk=performance.main_id, organization=self.org)
            if not PerformanceViewSet.visible(self, performance):
                raise NotFound()
        return performance

    def get(self, request, org_id, pk):
        performance = self.account(pk)
        account = PerformanceAccount.objects.filter(performance=performance).first()
        # Lesen legt keine Finanzdaten an.
        return Response(
            account_data(account)
            if account
            else {
                "performance": performance.pk,
                "days": days_data(performance),
                "claims": [],
                "payments": [],
            }
        )

    @transaction.atomic
    def post(self, request, org_id, pk):
        lock_bank_sources(self.org)
        performance = self.account(pk)
        account, _ = PerformanceAccount.objects.get_or_create(
            organization=self.org,
            performance=performance,
            defaults={"date": timezone.localdate(performance.event.starts_at)},
        )
        action = request.data.get("action")
        if action != "payment":
            actions.ensure_period_open(self.org, account.date)
        if action == "agreement":
            actions.ensure_agreement_changeable(performance, account)
            data = AgreementInput(data=request.data)
            data.is_valid(raise_exception=True)
            actions.set_agreement(self.org, request.user, account, data.validated_data)
        elif action == "replace_invoice":
            if (
                "billing" not in self.org.enabled_modules
                or "billing.edit" not in self.org_permissions
            ):
                raise PermissionDenied()
            actions.replace_invoice(self.org, request.user, account)
        elif action == "batch_claims":
            key = idempotency.claim(request, f"music.claims.{self.org.pk}.{pk}", required=True)
            if key.done:
                return Response(account_data(account))
            data = BatchClaims(data=request.data)
            data.is_valid(raise_exception=True)
            created = actions.create_claims(
                self.org,
                request.user,
                performance,
                data.validated_data["template"],
                data.validated_data["rows"],
            )
            key.remember({"created": created})
        elif action == "claim":
            data = ClaimInput(data=request.data)
            data.is_valid(raise_exception=True)
            values = dict(data.validated_data)
            actions.set_claim(self.org, request.user, performance, values.pop("assignment"), values)
        elif action in ("approve", "void", "reopen"):
            actions.change_claim_status(
                self.org, request.user, performance, action, request.data.get("claim")
            )
        elif action == "payment":
            booking_id = serializers.IntegerField(min_value=1).run_validation(
                request.data.get("booking")
            )
            actions.assign_payment(
                self.org, request.user, performance, account, booking_id, request.data.get("claim")
            )
        else:
            raise serializers.ValidationError(gettext("Unbekannte Abrechnungsaktion."))
        return Response(account_data(account))


class PerformanceInvoiceView(SettlementView):
    @transaction.atomic
    def post(self, request, org_id, pk):
        if "billing" not in self.org.enabled_modules or "billing.edit" not in self.org_permissions:
            raise PermissionDenied()
        claim = idempotency.claim(request, f"music.invoice.{pk}", required=True)
        lock_bank_sources(self.org)
        performance = self.account(pk)
        account = get_object_or_404(
            PerformanceAccount, performance=performance, organization=self.org
        )
        if claim.done:
            invoice = get_object_or_404(Invoice, organization=self.org, pk=claim.result["invoice"])
            return Response(InvoiceDetailSerializer(invoice).data)
        if account.invoice_id:
            claim.remember({"invoice": account.invoice_id})
            return Response(InvoiceDetailSerializer(account.invoice).data)
        invoice = Invoice(organization=self.org, created_by=request.user)
        ElectronicInvoiceViewSet._save_commercial(self, invoice, request)
        if invoice.document_kind == "advance":
            raise serializers.ValidationError(
                gettext("Für die Auftrittsabrechnung bitte Rechnung oder Schlussrechnung wählen.")
            )
        if (
            invoice.partner_id != performance.customer_id
            or invoice.total != account.fee + account.travel + account.extras
        ):
            raise serializers.ValidationError(
                gettext("Kunde und Bruttobetrag müssen zur Auftrittsvereinbarung passen.")
            )
        account.invoice = invoice
        account.save(update_fields=["invoice"])
        claim.remember({"invoice": invoice.pk})
        record(self.org, request.user, "create", invoice, {"Auftritt": [None, performance.pk]})
        return Response(InvoiceDetailSerializer(invoice).data, status=201)
