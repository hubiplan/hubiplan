"""Reviewable, immutable SEPA runs; export never creates a financial booking."""

from decimal import Decimal

from django.db import transaction
from django.http import HttpResponse
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import NotFound
from rest_framework.response import Response

from audit.log import record
from core import idempotency
from finance.models import Account
from finance.services import lock_bank_sources
from finance.ueberweisung import Payee, xml

from .guest import NoStore
from .models import MusicianClaim, PayoutRun
from .payout_runs import create_run, remittance
from .settlement import SettlementView
from .settlement_actions import paid_amount, total
from .views import PerformanceViewSet


class ItemInput(Payee):
    claim = serializers.IntegerField(min_value=1)


class RunInput(serializers.Serializer):
    bank_account = serializers.IntegerField(min_value=1)
    execution_date = serializers.DateField()
    items = ItemInput(many=True, allow_empty=False, max_length=500)


def run_visible(view, run):
    return all(
        PerformanceViewSet.visible(view, item.claim.assignment.performance)
        for item in run.items.select_related("claim__assignment__performance__event")
    )


def data(run):
    items = list(
        run.items.select_related("expense__booking", "claim__assignment__performance__event")
    )

    def settled(item):
        return item.expense_id and not hasattr(item.expense.booking, "cancellation")

    return {
        "id": run.pk,
        "reference": str(run.reference),
        "bank_account": run.bank_account_id,
        "execution_date": run.execution_date,
        "cancelled": bool(run.cancelled_at),
        "exported": bool(run.exported_at),
        "completed": all(settled(item) for item in items),
        "total": str(sum((item.amount for item in items), Decimal(0))),
        "items": [
            {
                "claim": item.claim_id,
                "performance": item.claim.assignment.performance_id,
                "title": item.claim.assignment.performance.event.title,
                "amount": str(item.amount),
                "holder": item.payee["holder"],
                "iban": item.payee["iban"],
                "bic": item.payee["bic"],
                "settled": bool(settled(item)),
            }
            for item in items
        ],
    }


class PayoutRuns(NoStore, SettlementView):
    def get(self, request, org_id):
        claims = []
        for claim in (
            MusicianClaim.objects.filter(organization=self.org, status="approved")
            .exclude(payout_items__released=False)
            .select_related(
                "assignment__performance__event", "assignment__musician__membership__person"
            )
            .order_by("pk")
        ):
            if PerformanceViewSet.visible(self, claim.assignment.performance):
                amount = total(claim) - paid_amount(claim)
                if amount > 0:
                    musician = claim.assignment.musician
                    claims.append(
                        {
                            "id": claim.pk,
                            "name": str(musician.membership.person)
                            if musician.membership_id
                            else musician.name,
                            "title": claim.assignment.performance.event.title,
                            "amount": str(amount),
                        }
                    )
        return Response(
            {
                "runs": [
                    data(run)
                    for run in PayoutRun.objects.filter(organization=self.org).order_by("-pk")
                    if run_visible(self, run)
                ],
                "claims": claims,
                "banks": list(
                    Account.objects.filter(
                        organization=self.org, kind="bank", is_active=True
                    ).values("id", "name")
                ),
            }
        )

    @transaction.atomic
    def post(self, request, org_id):
        lock_bank_sources(self.org)
        key = idempotency.claim(request, f"music.payout.{self.org.pk}", required=True)
        if key.done:
            run = get_object_or_404(PayoutRun, organization=self.org, pk=key.result["run"])
            if not run_visible(self, run):
                raise NotFound()
            return Response(data(run))
        form = RunInput(data=request.data)
        form.is_valid(raise_exception=True)
        run = create_run(
            self.org,
            request.user,
            form.validated_data,
            lambda performance: PerformanceViewSet.visible(self, performance),
        )
        key.remember({"run": run.pk})
        return Response(data(run), status=201)


class PayoutRunAction(NoStore, SettlementView):
    @transaction.atomic
    def post(self, request, org_id, pk):
        lock_bank_sources(self.org)
        run = get_object_or_404(PayoutRun.objects.select_for_update(), organization=self.org, pk=pk)
        if not run_visible(self, run):
            raise NotFound()
        if request.data.get("action") == "cancel":
            if not run.cancelled_at:
                run.cancelled_at = timezone.now()
                run.save(update_fields=["cancelled_at"])
                run.items.update(released=True)
                record(
                    self.org,
                    request.user,
                    "update",
                    run,
                    {"Zahlungslauf aufgehoben": [False, True]},
                )
            return Response(data(run))
        if request.data.get("action") != "export" or run.cancelled_at:
            raise serializers.ValidationError(
                gettext("Dieser Zahlungslauf kann nicht exportiert werden.")
            )
        if not run.debtor.get("iban") or any(
            not item.payee.get("iban") for item in run.items.all()
        ):
            raise serializers.ValidationError(
                gettext("Dieser Zahlungslauf kann nicht exportiert werden.")
            )
        for item in run.items.select_related("claim"):
            if (
                item.claim.status != "approved"
                or total(item.claim) - paid_amount(item.claim) != item.amount
                or item.expense_id
            ):
                raise serializers.ValidationError(
                    gettext("Die Zahlungen haben sich geändert. Bitte den Zahlungslauf prüfen.")
                )
        content = xml(run, remittance)
        if not run.exported_at:
            run.exported_at = timezone.now()
            run.save(update_fields=["exported_at"])
            record(
                self.org, request.user, "update", run, {"Bankexport": [None, str(run.reference)]}
            )
        response = HttpResponse(content, content_type="application/xml")
        response["Content-Disposition"] = f'attachment; filename="music-payout-{run.reference}.xml"'
        response["Cache-Control"] = "no-store"
        return response
