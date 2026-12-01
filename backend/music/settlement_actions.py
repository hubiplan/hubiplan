"""Abrechnung eines Auftritts: die einzelnen Schritte, ohne HTTP.

Jede Funktion ändert genau einen Vorgang und schreibt das Protokoll dazu. Rechte, Sperren
(``lock_bank_sources``), die Transaktion und das Lesen der Eingabe bleiben in der View
(``settlement.SettlementView``).
"""

from __future__ import annotations

from decimal import Decimal

from django.core.exceptions import ValidationError as DjangoValidationError
from django.db.models import Sum
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers

from access.modules import module_on
from audit.log import record
from finance.models import Booking
from finance.services import ensure_open

from .models import (
    Assignment,
    FeeTemplate,
    MusicianClaim,
    PayoutItem,
    PerformanceExpense,
    PreviousPerformanceInvoice,
)


def total(claim):
    return claim.fee + claim.allowance + claim.expenses


def active_payments(claim):
    return claim.payments.filter(booking__cancellation__isnull=True)


def paid_amount(claim):
    return active_payments(claim).aggregate(amount=Sum("booking__amount"))["amount"] or Decimal(0)


def ensure_period_open(org, date) -> None:
    """Wie ``finance.services.ensure_open``, mit der Fehlermeldung der Schnittstelle."""
    try:
        ensure_open(org, date=date)
    except DjangoValidationError as exc:
        raise serializers.ValidationError(exc.messages) from exc


def ensure_agreement_changeable(performance, account) -> None:
    """Die Vereinbarung lässt sich nur ändern, solange weder Zusage noch Rechnung daran hängen."""
    if performance.engagement_documents.filter(kind="offer", status="accepted").exists():
        raise serializers.ValidationError(gettext("Bitte zuerst die bestehende Zusage aufheben."))
    if account.invoice_id and account.invoice.status != "draft":
        raise serializers.ValidationError(
            gettext("Die Vereinbarung ist bereits mit einer Rechnung verbunden.")
        )


def set_agreement(org, user, account, values: dict) -> None:
    """Vereinbarung mit dem Veranstalter (Gage, Fahrt, Extras, Vermerk) ändern."""
    previous = {field: str(getattr(account, field)) for field in values}
    for field, value in values.items():
        setattr(account, field, value)
    account.save()
    record(
        org,
        user,
        "update",
        account,
        {"Vereinbarung": [previous, {field: str(getattr(account, field)) for field in values}]},
    )


def replace_invoice(org, user, account) -> None:
    """Stornierte Veranstalterrechnung ablegen, damit eine neue gestellt werden kann."""
    if not account.invoice_id or account.invoice.status != "cancelled":
        raise serializers.ValidationError(
            gettext("Bitte die Veranstalterrechnung zuerst stornieren.")
        )
    PreviousPerformanceInvoice.objects.create(
        organization=org, account=account, invoice=account.invoice
    )
    record(org, user, "update", account, {"Frühere Rechnung": [None, account.invoice_id]})
    account.invoice = None
    account.save(update_fields=["invoice"])


def create_claims(org, user, performance, template_id: int, rows: list[dict]) -> int:
    """Vergütungen für mehrere Einteilungen nach einer Vorlage anlegen. Rückgabe: wie viele."""
    template = get_object_or_404(
        FeeTemplate.objects.select_for_update(), organization=org, active=True, pk=template_id
    )
    ids = [r["assignment"] for r in rows]
    available = set(
        Assignment.objects.filter(
            organization=org, performance__in=performance.group(), pk__in=ids
        ).values_list("pk", flat=True)
    )
    if (
        len(ids) != len(set(ids))
        or available != set(ids)
        or MusicianClaim.objects.filter(assignment_id__in=ids).exists()
    ):
        raise serializers.ValidationError(
            gettext("Bitte nur Einteilungen dieses Auftritts ohne vorhandene Vergütung auswählen.")
        )
    for row in rows:
        claim = MusicianClaim.objects.create(
            organization=org,
            assignment_id=row["assignment"],
            fee=template.fee,
            allowance=template.allowance,
            expenses=0,
            attended=row["attended"],
        )
        record(
            org,
            user,
            "create",
            claim,
            {"Vergütungsvorlage": [None, template.pk], "Teilnahme": [None, claim.attended]},
        )
    return len(rows)


def set_claim(org, user, performance, assignment_id: int, values: dict) -> None:
    """Vergütung einer Einteilung anlegen oder ändern, solange sie nicht freigegeben ist."""
    assignment = get_object_or_404(
        Assignment, pk=assignment_id, performance__in=performance.group(), organization=org
    )
    claim, _ = MusicianClaim.objects.get_or_create(organization=org, assignment=assignment)
    if claim.status != "draft":
        raise serializers.ValidationError(gettext("Freigegebene Vergütungen sind unveränderbar."))
    previous = {field: str(getattr(claim, field)) for field in values}
    for field, value in values.items():
        setattr(claim, field, value)
    claim.save()
    record(
        org,
        user,
        "update",
        claim,
        {
            "Vergütung": [previous, {field: str(getattr(claim, field)) for field in values}],
            "Teilnahme": [None, claim.attended],
            "Vermerk": [None, claim.note],
        },
    )


def change_claim_status(org, user, performance, action: str, claim_id) -> None:
    """Vergütung freigeben (``approve``), aufheben (``void``) oder wieder öffnen (``reopen``)."""
    claim = get_object_or_404(
        MusicianClaim,
        pk=claim_id,
        assignment__performance__in=performance.group(),
        organization=org,
    )
    if PayoutItem.objects.filter(claim=claim, released=False).exists():
        raise serializers.ValidationError(gettext("Bitte zuerst den Zahlungslauf aufheben."))
    if active_payments(claim).exists():
        raise serializers.ValidationError(
            gettext("Bitte zuerst die Auszahlung in der Kasse stornieren.")
        )
    previous_status = claim.status
    if action == "approve":
        day = claim.assignment.performance.event
        if (
            claim.status != "draft"
            or not claim.attended
            or total(claim) <= 0
            or day.is_cancelled
            or day.ends_at > timezone.now()
        ):
            raise serializers.ValidationError(
                gettext(
                    "Freigabe erst nach dem Auftritt mit bestätigter Teilnahme "
                    "und positivem Betrag."
                )
            )
        claim.status, claim.approved_by, claim.approved_at = ("approved", user, timezone.now())
    elif action == "reopen":
        if claim.status != "void":
            raise serializers.ValidationError(gettext("Bitte die Vergütung zuerst aufheben."))
        claim.status = "draft"
        claim.approved_by, claim.approved_at = None, None
    else:
        claim.status = "void"
    claim.save()
    record(org, user, "update", claim, {"Freigabe": [previous_status, claim.status]})


def assign_payment(org, user, performance, account, booking_id: int, claim_id) -> None:
    """Ausgabe aus der Kasse dem Auftritt zuordnen, auf Wunsch als Auszahlung einer Vergütung.

    Ist die Buchung schon genau so zugeordnet, geschieht nichts."""
    booking = get_object_or_404(
        Booking.objects.select_for_update(), pk=booking_id, organization=org
    )
    claim = (
        get_object_or_404(
            MusicianClaim,
            pk=claim_id,
            assignment__performance__in=performance.group(),
            organization=org,
        )
        if claim_id
        else None
    )
    existing = PerformanceExpense.objects.filter(booking=booking).first()
    if (
        existing
        and existing.account_id == account.pk
        and existing.claim_id == (claim.pk if claim else None)
    ):
        return
    if (
        existing
        or booking.kind != "expense"
        or booking.cancels_id
        or hasattr(booking, "cancellation")
        or hasattr(booking, "incoming_invoice")
        or hasattr(booking, "payment")
    ):
        raise serializers.ValidationError(
            gettext("Diese Ausgabe ist bereits zugeordnet oder nicht verwendbar.")
        )
    if claim and (
        claim.status != "approved"
        or booking.amount <= 0
        or booking.amount > total(claim) - paid_amount(claim)
    ):
        raise serializers.ValidationError(
            gettext(
                "Die Auszahlung muss positiv sein und darf den offenen "
                "Vergütungsbetrag nicht übersteigen."
            )
        )
    ensure_period_open(org, booking.date)
    payout_item = (
        PayoutItem.objects.filter(claim=claim, released=False).select_related("run").first()
        if claim
        else None
    )
    if payout_item and (
        payout_item.expense_id
        or booking.amount != payout_item.amount
        or booking.account_id != payout_item.run.bank_account_id
        or not payout_item.run.exported_at
    ):
        raise serializers.ValidationError(
            gettext("Die Buchung muss zum exportierten Zahlungslauf passen.")
        )
    expense = PerformanceExpense.objects.create(
        organization=org, account=account, claim=claim, booking=booking
    )
    if claim and not booking.allowance and module_on(org, "tax"):
        # Vergütung an Musiker: künstlerische Tätigkeit, zählt gegen den
        # Übungsleiterfreibetrag des Musikers (Konzept vereinskasse-steuern, S3)
        booking.allowance = Booking.Allowance.TRAINER
        booking.save(update_fields=["allowance"])
        record(
            org,
            user,
            "update",
            booking,
            {"Aufwandsvergütung": ["", str(Booking.Allowance.TRAINER.label)]},
        )
    if payout_item:
        payout_item.expense = expense
        payout_item.save(update_fields=["expense"])
    record(org, user, "update", account, {"Ausgabe": [None, booking.display_number]})


def after_update(instance) -> None:
    """Folgen einer Änderung am Auftritt: Ein angehängter Tag verliert seine leere eigene
    Abrechnung, und der Auftraggeber gilt für alle Tage des Vertrags."""
    from .models import Performance, PerformanceAccount

    if instance.main_id:
        # Leere eigene Abrechnung eines angehängten Tages (nur Lesen/Öffnen) fällt weg
        PerformanceAccount.objects.filter(performance=instance, invoice__isnull=True).delete()
    Performance.objects.filter(main=instance).exclude(customer=instance.customer).update(
        customer=instance.customer
    )
