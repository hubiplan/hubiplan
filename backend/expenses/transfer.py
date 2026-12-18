"""Sammelüberweisung freigegebener Auslagen (A3): eine pain.001-Datei fürs Onlinebanking.

Die Datei entsteht mit demselben Baustein wie bei den Musikern (``finance.ueberweisung.xml``, ISO-
Schema und DK-Regeln). Beim ersten Herunterladen bucht HUBIplan jede Auslage als Ausgabe am
Ausführungstag; vorher lässt sich der Lauf aufheben. Danach korrigiert nur ein Storno der
Buchung (die Auslage ist dann wieder freigegeben).
"""

from __future__ import annotations

from decimal import Decimal

from django.db import transaction
from django.http import HttpResponse
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import serializers, status
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts import step_up
from core import idempotency
from finance.bank_access_views import BankProblem
from finance.bankweg import BankError
from finance.models import Account
from finance.services import lock_bank_sources

from . import sepa_bank, services
from .data import masked
from .models import ExpenseClaim, TransferItem, TransferRun
from .transfer_runs import cancel_run, create_run, export_run
from .views import ExpenseMixin

S = ExpenseClaim.Status


def _bank_data(run: TransferRun, user) -> dict:
    by = run.bank_submitted_by
    return {
        "bank_submitted_at": run.bank_submitted_at,
        "bank_submitted_by_name": (by.get_full_name() or by.get_username()) if by else "",
        "bank_orders": [
            {k: o.get(k) for k in ("order", "count", "at", "vop", "instant")}
            for o in run.bank_orders
        ],
        "bank": {
            "connected": sepa_bank.connected(run),
            "obstacle": sepa_bank.obstacle(run, user) if sepa_bank.connected(run) else "",
        },
    }


def run_data(run: TransferRun, user=None) -> dict:
    items = list(run.items.select_related("claim__membership__person").order_by("pk"))
    return {
        **_bank_data(run, user),
        "id": run.pk,
        "reference": str(run.reference),
        "bank_account": run.bank_account_id,
        "execution_date": run.execution_date,
        "cancelled": bool(run.cancelled_at),
        "exported": bool(run.exported_at),
        "created_at": run.created_at,
        "total": str(sum((i.amount for i in items), Decimal(0))),
        "items": [
            {
                "claim": i.claim_id,
                "number": i.claim.number,
                "name": services.person_name(i.claim),
                "amount": str(i.amount),
                "holder": i.payee.get("holder", ""),
                "iban": masked(i.payee.get("iban", "")),
                "paid": i.claim.status == S.PAID,
            }
            for i in items
        ],
    }


class TransferRunsView(ExpenseMixin, APIView):
    """GET: Läufe und auszahlbare Auslagen · POST: neuen Lauf anlegen."""

    def check_pay(self):
        if not self.can_pay:
            raise PermissionDenied(gettext("Zum Auszahlen fehlt das Recht, die Kasse zu führen."))

    def get(self, request, org_id: int):

        busy = set(
            TransferItem.objects.filter(organization=self.org, released=False).values_list(
                "claim_id", flat=True
            )
        )
        ready = []
        for claim in (
            ExpenseClaim.objects.filter(
                organization=self.org, status=S.APPROVED, payout=ExpenseClaim.Payout.BANK
            )
            .select_related("membership__person", "advance")
            .prefetch_related("lines")
            .order_by("approved_at", "pk")
        ):
            if claim.pk in busy or claim.amount_due <= 0 or not claim.payee.get("iban"):
                continue
            ready.append(
                {
                    "id": claim.pk,
                    "number": claim.number,
                    "name": services.person_name(claim),
                    "purpose": claim.purpose,
                    "amount": str(claim.amount_due),
                    "holder": claim.payee.get("holder", ""),
                    "iban": masked(claim.payee.get("iban", "")),
                    "categories_ok": all(line.category_id for line in claim.lines.all()),
                }
            )
        return Response(
            {
                "runs": [
                    run_data(r, request.user)
                    for r in TransferRun.objects.filter(organization=self.org).select_related(
                        "bank_account__bank_access", "organization", "bank_submitted_by"
                    )[:50]
                ],
                "ready": ready,
                "banks": [
                    {"id": a.pk, "name": a.name}
                    for a in Account.objects.filter(
                        organization=self.org, kind="bank", is_active=True
                    ).exclude(iban="")
                ],
                "can_pay": self.can_pay,
            }
        )

    @transaction.atomic
    def post(self, request, org_id: int):

        self.check_pay()
        lock_bank_sources(self.org)
        key = idempotency.claim(request, f"expenses.transfer.{self.org.pk}", required=True)
        if key.done:
            run = get_object_or_404(TransferRun, organization=self.org, pk=key.result["run"])
            return Response(run_data(run, request.user))
        run = create_run(self.org, request.user, request.data)
        key.remember({"run": run.pk})
        return Response(run_data(run, request.user), status=status.HTTP_201_CREATED)


class TransferActionView(ExpenseMixin, APIView):
    """POST {action: export|cancel}: Datei herunterladen (bucht beim ersten Mal) oder aufheben."""

    @transaction.atomic
    def post(self, request, org_id: int, pk: int):

        if not self.can_pay:
            raise PermissionDenied()
        lock_bank_sources(self.org)
        run = get_object_or_404(
            TransferRun.objects.select_for_update(), organization=self.org, pk=pk
        )
        action = request.data.get("action")
        if action == "cancel":
            cancel_run(self.org, request.user, run)
            return Response(run_data(run, request.user))
        if action != "export" or run.cancelled_at:
            raise serializers.ValidationError(gettext("Dieser Lauf lässt sich nicht exportieren."))
        content = export_run(self.org, request.user, run)
        response = HttpResponse(content, content_type="application/xml")
        response["Content-Disposition"] = f'attachment; filename="auslagen-{run.reference}.xml"'
        response["Cache-Control"] = "no-store"
        return response


class BankSubmitInput(serializers.Serializer):
    pin = serializers.CharField(max_length=100, trim_whitespace=False)
    confirm_retry = serializers.BooleanField(required=False, default=False)
    confirm_download = serializers.BooleanField(required=False, default=False)
    instant = serializers.BooleanField(required=False, default=False)


class TransferBankView(ExpenseMixin, APIView):
    """POST: Lauf bei der Bank einreichen (FinTS). PIN nur im Anfragekörper, nie gespeichert;
    Empfängerüberprüfung und Freigabe gehen über …/finance/bank-tasks/<id>/continue/ weiter."""

    def post(self, request, org_id: int, pk: int):
        if not self.can_pay:
            raise PermissionDenied(gettext("Zum Auszahlen fehlt das Recht, die Kasse zu führen."))
        step_up.require(request)
        data = BankSubmitInput(data=request.data)
        data.is_valid(raise_exception=True)
        values = data.validated_data
        run = get_object_or_404(
            TransferRun.objects.select_related("bank_account__bank_access", "organization"),
            organization=self.org,
            pk=pk,
        )
        try:
            answer = sepa_bank.submit(
                run,
                request.user,
                values["pin"],
                confirm_retry=values["confirm_retry"],
                confirm_download=values["confirm_download"],
                instant=values["instant"],
            )
        except BankError as exc:
            raise BankProblem(exc) from exc
        return Response(answer)
