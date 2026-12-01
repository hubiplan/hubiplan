"""Sammelüberweisung freigegebener Auslagen (A3): eine pain.001-Datei fürs Onlinebanking.

Die Datei entsteht mit demselben Baustein wie bei den Musikern (``music.sepa_transfer.xml``, ISO-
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

from changes import idempotency

from . import services
from .data import masked
from .models import ExpenseClaim, TransferItem, TransferRun
from .transfer_runs import cancel_run, create_run, export_run
from .views import ExpenseMixin

S = ExpenseClaim.Status


def run_data(run: TransferRun) -> dict:
    items = list(run.items.select_related("claim__membership__person").order_by("pk"))
    return {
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
        from finance.models import Account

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
                    run_data(r) for r in TransferRun.objects.filter(organization=self.org)[:50]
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
        from finance.services import lock_bank_sources

        self.check_pay()
        lock_bank_sources(self.org)
        key = idempotency.claim(request, f"expenses.transfer.{self.org.pk}", required=True)
        if key.done:
            run = get_object_or_404(TransferRun, organization=self.org, pk=key.result["run"])
            return Response(run_data(run))
        run = create_run(self.org, request.user, request.data)
        key.remember({"run": run.pk})
        return Response(run_data(run), status=status.HTTP_201_CREATED)


class TransferActionView(ExpenseMixin, APIView):
    """POST {action: export|cancel}: Datei herunterladen (bucht beim ersten Mal) oder aufheben."""

    @transaction.atomic
    def post(self, request, org_id: int, pk: int):
        from finance.services import lock_bank_sources

        if not self.can_pay:
            raise PermissionDenied()
        lock_bank_sources(self.org)
        run = get_object_or_404(
            TransferRun.objects.select_for_update(), organization=self.org, pk=pk
        )
        action = request.data.get("action")
        if action == "cancel":
            cancel_run(self.org, request.user, run)
            return Response(run_data(run))
        if action != "export" or run.cancelled_at:
            raise serializers.ValidationError(gettext("Dieser Lauf lässt sich nicht exportieren."))
        content = export_run(self.org, request.user, run)
        response = HttpResponse(content, content_type="application/xml")
        response["Content-Disposition"] = f'attachment; filename="auslagen-{run.reference}.xml"'
        response["Cache-Control"] = "no-store"
        return response
