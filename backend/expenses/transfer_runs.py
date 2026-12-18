"""Sammelüberweisung für Auslagen: anlegen, aufheben und beim Export buchen, ohne HTTP."""

from __future__ import annotations

import datetime
import uuid

from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers

from audit.log import record
from finance.models import Account
from finance.ueberweisung import Payee, xml

from . import services
from .data import drf_errors
from .models import ExpenseClaim, TransferItem, TransferRun

S = ExpenseClaim.Status


def remittance(item, reference: str) -> str:
    return f"Auslage {item.claim.number} {item.claim.purpose}"[:140]


def create_run(org, user, data) -> TransferRun:
    """Freigegebene Auslagen zu einem Lauf bündeln; die Datei wird einmal zur Probe erzeugt."""

    try:
        day = datetime.date.fromisoformat(str(data.get("execution_date")))
    except ValueError as exc:
        raise serializers.ValidationError(
            {"execution_date": gettext("Bitte einen Ausführungstag angeben.")}
        ) from exc
    today = timezone.localdate()
    if not today <= day <= today + datetime.timedelta(days=365):
        raise serializers.ValidationError(
            gettext("Bitte einen zukünftigen Ausführungstag innerhalb eines Jahres wählen.")
        )
    bank = get_object_or_404(
        Account,
        organization=org,
        pk=data.get("bank_account"),
        kind="bank",
        is_active=True,
    )
    debtor = Payee(data={"holder": org.name, "iban": bank.iban, "bic": bank.bic})
    debtor.is_valid(raise_exception=True)
    ids = [int(i) for i in data.get("claims") or [] if str(i).isdigit()]
    if not ids or len(set(ids)) != len(ids) or len(ids) > 500:
        raise serializers.ValidationError(gettext("Bitte Auslagen auswählen."))
    claims = list(
        ExpenseClaim.objects.select_for_update().filter(organization=org, pk__in=ids).order_by("pk")
    )
    if len(claims) != len(ids):
        raise serializers.ValidationError(gettext("Unbekannte Auslage."))
    run = TransferRun.objects.create(
        organization=org,
        reference=uuid.uuid4(),
        bank_account=bank,
        execution_date=day,
        debtor=debtor.validated_data,
        created_by=user,
    )
    for claim in claims:
        payee = Payee(data=claim.payee or {})
        if (
            claim.status != S.APPROVED
            or claim.payout != ExpenseClaim.Payout.BANK
            or claim.amount_due <= 0
            or claim.transfers.filter(released=False).exists()
            or not payee.is_valid()
        ):
            raise serializers.ValidationError(
                gettext(
                    "{number} ist nicht freigegeben, ohne Bankverbindung oder schon in "
                    "einer Sammelüberweisung."
                ).format(number=claim.number)
            )
        if not all(line.category_id for line in claim.lines.all()):
            raise serializers.ValidationError(
                gettext("{number}: Bitte zuerst für jede Position eine Kategorie wählen.").format(
                    number=claim.number
                )
            )
        TransferItem.objects.create(
            organization=org,
            run=run,
            claim=claim,
            amount=claim.amount_due,
            payee=payee.validated_data,
        )
    xml(run, remittance)  # Ungültige Datei bricht hier ab, bevor jemand sie bekommt
    record(org, user, "create", run, {"Sammelüberweisung": [None, str(run.reference)]})
    return run


def cancel_run(org, user, run: TransferRun) -> None:
    """Lauf aufheben, solange die Datei noch nicht heruntergeladen und gebucht ist."""
    if run.exported_at or run.bank_orders:
        raise serializers.ValidationError(
            gettext(
                "Die Datei wurde schon heruntergeladen und gebucht. Bitte einzelne "
                "Buchungen stornieren."
            )
        )
    if not run.cancelled_at:
        run.cancelled_at = timezone.now()
        run.save(update_fields=["cancelled_at"])
        run.items.update(released=True)
        record(org, user, "update", run, {"Sammelüberweisung aufgehoben": [False, True]})


def changed(run: TransferRun) -> str:
    """Nummer der ersten Auslage, die nicht mehr zum Lauf passt; leer, wenn alle passen."""
    for item in run.items.select_related("claim").order_by("pk"):
        claim = item.claim
        if claim.status != S.APPROVED or claim.amount_due != item.amount:
            return claim.number
    return ""


def book_run(org, user, run: TransferRun, *, via: str = "Bankexport") -> None:
    """Jede Auslage des Laufs am Ausführungstag als Ausgabe buchen (einmal)."""
    if run.exported_at:
        return
    with drf_errors():
        for item in run.items.select_related("claim").order_by("pk"):
            claim = item.claim
            if claim.status != S.APPROVED or claim.amount_due != item.amount:
                raise serializers.ValidationError(
                    gettext(
                        "{number} hat sich geändert. Bitte den Lauf aufheben und neu anlegen."
                    ).format(number=claim.number)
                )
            services.pay(
                claim,
                user,
                account=run.bank_account,
                date=run.execution_date,
                transfer=run,
            )
    # Bezahlt: Ein späteres Storno macht die Auslage wieder frei für einen neuen Lauf
    run.items.update(released=True)
    run.exported_at = timezone.now()
    run.save(update_fields=["exported_at"])
    record(org, user, "update", run, {via: [None, str(run.reference)]})


def export_run(org, user, run: TransferRun) -> bytes:
    """Datei des Laufs; beim ersten Mal wird jede Auslage am Ausführungstag gebucht."""
    if run.bank_submitted_at:
        raise serializers.ValidationError(
            gettext(
                "Der Lauf ist schon bei der Bank eingereicht. Die Datei bitte nicht zusätzlich "
                "hochladen."
            )
        )
    book_run(org, user, run)
    return xml(run, remittance)
