"""Zahlungslauf für Vergütungen anlegen: der Ablauf, ohne HTTP."""

from __future__ import annotations

import datetime

from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import NotFound

from audit.log import record
from finance.models import Account
from finance.ueberweisung import Payee, xml

from .models import MusicianClaim, PayoutItem, PayoutRun
from .settlement_actions import paid_amount, total


def remittance(item, reference: str) -> str:
    """Verwendungszweck je Auszahlung in der Sammelüberweisung."""
    return f"Musikverguetung {item.claim_id} / {reference[:12]}"


def create_run(org, user, values: dict, visible) -> PayoutRun:
    """Freigegebene Vergütungen zu einem Lauf bündeln; ``visible(auftritt)`` begrenzt die Sicht.

    Die Datei wird einmal zur Probe erzeugt: Ein ungültiger Lauf entsteht gar nicht erst."""
    if (
        not timezone.localdate()
        <= values["execution_date"]
        <= timezone.localdate() + datetime.timedelta(days=365)
    ):
        raise serializers.ValidationError(
            gettext("Bitte einen zukünftigen Ausführungstag innerhalb eines Jahres wählen.")
        )
    bank = get_object_or_404(
        Account, organization=org, pk=values["bank_account"], kind="bank", is_active=True
    )
    debtor = Payee(data={"holder": org.name, "iban": bank.iban, "bic": bank.bic})
    debtor.is_valid(raise_exception=True)
    ids = [row["claim"] for row in values["items"]]
    claims = {
        row.pk: row
        for row in MusicianClaim.objects.select_for_update()
        .filter(organization=org, pk__in=ids)
        .select_related("assignment__performance__event")
    }
    if len(set(ids)) != len(ids) or len(claims) != len(ids):
        raise serializers.ValidationError(
            gettext("Bitte unterschiedliche verfügbare Vergütungen wählen.")
        )
    run = PayoutRun.objects.create(
        organization=org,
        bank_account=bank,
        execution_date=values["execution_date"],
        debtor=debtor.validated_data,
        created_by=user,
    )
    for row in values["items"]:
        claim = claims[row.pop("claim")]
        if not visible(claim.assignment.performance):
            raise NotFound()
        amount = total(claim) - paid_amount(claim)
        if (
            claim.status != "approved"
            or amount <= 0
            or PayoutItem.objects.filter(claim=claim, released=False).exists()
        ):
            raise serializers.ValidationError(
                gettext(
                    "Diese Vergütung ist bezahlt, nicht freigegeben "
                    "oder bereits in einem Zahlungslauf."
                )
            )
        PayoutItem.objects.create(organization=org, run=run, claim=claim, amount=amount, payee=row)
    xml(run, remittance)  # Fail atomically before a run can be offered for download.
    record(org, user, "create", run, {"Zahlungslauf": [None, str(run.reference)]})
    return run
