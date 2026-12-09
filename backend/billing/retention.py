"""Rechnungen in der Aufbewahrung der Kasse (``finance/retention.py``, docs/aufbewahrung.md).

Rechnungs-, Mahnungs- und SEPA-Dateien gehen mit den Belegen nach 8 Jahren; Rechnungen,
Posten, Mahntexte, beendete Mandate und E-Rechnungen werden mit den Büchern nach 10 Jahren
anonymisiert. Fristen und Ablauf bestimmt die Kasse.
"""

from __future__ import annotations

import datetime

from dateutil.relativedelta import relativedelta
from django.db.models import Max

from core.encfields import update_encrypted
from finance import retention
from finance.retention import ANON
from incoming.models import IncomingInvoice, IncomingValidation

from . import einvoice_retention
from .models import (
    DebitRun,
    Dunning,
    Invoice,
    InvoiceAdvance,
    InvoiceArtifact,
    InvoiceDelivery,
    InvoiceHybridArtifact,
    InvoiceLine,
    Mandate,
)


def _mandate_end(mandate) -> datetime.date:
    """Ende eines Mandats: Widerruf, sonst 36 Monate nach der letzten Nutzung (SEPA-Regel);
    ein laufendes Mandat endet frühestens heute plus 36 Monate."""
    if mandate.revoked_on:
        return mandate.revoked_on
    last = mandate.last_used_on or mandate.signed_on
    return last + relativedelta(months=36)


def document_dates(org, start, end) -> list:
    # A later final invoice keeps the underlying advance evidence for at least
    # as long as the reconciliation, including delayed issue/cancellation.
    latest_final = InvoiceAdvance.objects.filter(
        organization=org, advance__date__gte=start, advance__date__lte=end
    ).aggregate(latest=Max("final_invoice__updated_at"))["latest"]
    return [latest_final] if latest_final else []


def documents(org, start, end, delete_file) -> dict[str, int]:
    """Rechnungs-, E-Rechnungs-, Mahnungs- und SEPA-Dateien des Geschäftsjahres."""
    counts: dict[str, int] = {}
    n = 0
    for i in Invoice.objects.filter(organization=org, date__gte=start, date__lte=end).exclude(
        issued_pdf=""
    ):
        delete_file(i.issued_pdf)
        i.issued_pdf = ""
        i.save(update_fields=["issued_pdf"])
        n += 1
    for i in Invoice.objects.filter(organization=org, date__gte=start, date__lte=end).exclude(
        cancellation_pdf=""
    ):
        delete_file(i.cancellation_pdf)
        i.cancellation_pdf = ""
        i.save(update_fields=["cancellation_pdf"])
        n += 1
    counts["Rechnungs-PDFs"] = n
    counts["E-Rechnungsdateien"] = einvoice_retention.purge_files(org, start, end, delete_file)

    n = 0
    for d in Dunning.objects.filter(organization=org, date__gte=start, date__lte=end).exclude(
        issued_pdf=""
    ):
        delete_file(d.issued_pdf)
        d.issued_pdf = ""
        d.save(update_fields=["issued_pdf"])
        n += 1
    counts["Mahnungs-PDFs"] = n
    counts["SEPA-Dateien"] = (
        DebitRun.objects.filter(
            organization=org, collection_date__gte=start, collection_date__lte=end
        )
        .exclude(xml="")
        .update(xml="")
    )
    return counts


def records(org, start, end, bookings, ids) -> dict[str, int]:
    """Rechnungen, Posten, Mahntexte, beendete Mandate und E-Rechnungen anonymisieren."""
    counts: dict[str, int] = {}
    invoices = ids(
        Invoice.objects.filter(organization=org, date__gte=start, date__lte=end), "invoice"
    )
    Dunning.objects.filter(invoice__in=invoices).update(text="")
    # Mitgliedsrechnungen brauchen sonst ein Mitglied (Constraint rechnung_empfaenger)
    invoices.filter(
        recipient_kind__in=[
            Invoice.Recipient.MEMBER,
            Invoice.Recipient.PARTNER,
            Invoice.Recipient.HOUSEHOLD,
            Invoice.Recipient.REGISTRATION,
        ]
    ).update(
        recipient_kind=Invoice.Recipient.ANONYMIZED, membership=None, partner=None, household=None
    )
    counts["Rechnungen"] = update_encrypted(
        invoices,
        recipient_name=ANON,
        recipient_address="",
        recipient_email="",
        note="",
        membership=None,
        electronic_data={},
    )
    # SEPA-Mandate (Gesamtaudit 15.11., PF-16): Sie bleiben als Beleg mit den Büchern
    # (docs/aufbewahrung.md) und werden mit den Büchern des Jahres anonymisiert, in dem sie
    # endeten: Widerruf, sonst 36 Monate nach der letzten Lastschrift bzw. der Unterschrift
    # (SEPA-Regel). Mandatsreferenz, Daten und Stand bleiben; laufende Mandate nie.
    ended = [m.pk for m in Mandate.objects.filter(organization=org) if _mandate_end(m) <= end]
    counts["SEPA-Mandate"] = update_encrypted(
        ids(Mandate.objects.filter(pk__in=ended), "mandate"), holder=ANON, iban="", bic=""
    )
    ids(einvoice_retention.incoming_for_period(org, start, end), "incominginvoice")
    einvoice_retention.anonymize(org, start, end)
    commercial_lines = InvoiceLine.objects.filter(invoice__in=invoices).exclude(electronic_data={})
    update_encrypted(commercial_lines, text=ANON, detail="")
    update_encrypted(InvoiceLine.objects.filter(invoice__in=invoices), electronic_data={})
    # Posten nennen in Sammelrechnungen Mitglieder mit Namen (Audit 02.11. BP-F03)
    counts["Rechnungsposten"] = update_encrypted(
        InvoiceLine.objects.filter(invoice__in=invoices, membership__isnull=False),
        text=ANON,
        detail="",
        membership=None,
    )
    InvoiceLine.objects.filter(invoice__in=invoices).exclude(detail="").update(detail="")
    return counts


def register() -> None:
    retention.register(
        "billing",
        10,
        retention.Holding(
            sources=(
                (IncomingInvoice, "created_at__date"),
                (IncomingValidation, "incoming__created_at__date"),
                (InvoiceArtifact, "invoice__date"),
                (InvoiceAdvance, "final_invoice__date"),
                (InvoiceDelivery, "invoice__date"),
                (InvoiceHybridArtifact, "invoice__date"),
                (Invoice, "date"),
                (Dunning, "date"),
                (DebitRun, "collection_date"),
            ),
            drafts=(Invoice, IncomingInvoice),
            document_dates=document_dates,
            days=(
                (Invoice, "date"),
                (Dunning, "date"),
                (DebitRun, "collection_date"),
                (IncomingInvoice, "created_at__date"),
            ),
            documents=documents,
            records=records,
        ),
    )
