"""Tabellen der Rechnungen im Export der Kassendaten (GoBD, ``finance/gobd_export.py``)."""

from __future__ import annotations

import hashlib

from core.i18n import german
from finance import gobd_export
from finance.gobd_export import Table, _columns, _date, _money, _safe, _stamp

from . import archive
from .einvoice_retention import export_table
from .models import DebitItem, DebitRun, Dunning, Invoice, InvoiceLine, Payment


def tables(org, start, end, add, add_file) -> list[Table]:
    """Rechnungen, Posten, Zahlungen, Lastschriften und Mahnungen des Geschäftsjahres."""
    invoices = list(
        Invoice.objects.filter(
            organization=org, number__isnull=False, date__gte=start, date__lte=end
        )
        .select_related("organization")
        .order_by("year", "number")
    )
    inv = Table(
        "rechnungen.csv",
        "Rechnungen",
        "Festgeschriebene Rechnungen mit Rechnungsdatum im Geschäftsjahr",
        _columns(
            "Rechnungsnummer",
            "Rechnungsdatum",
            "fällig am",
            "Empfänger",
            "Betreff",
            "Betrag",
            "bezahlt",
            "Status",
            "storniert am",
            "Mahnstufe",
            "PDF",
            "SHA-256 PDF",
            "Rechnungsart",
            "angerechnete Anzahlungen",
            "Stornorechnung",
            "Datum Stornorechnung",
            "Grund des Stornos",
            "PDF Stornorechnung",
            "SHA-256 PDF Stornorechnung",
            num=("Betrag", "bezahlt"),
            date=("Rechnungsdatum", "fällig am"),
        ),
    )
    for i in invoices:
        path = ""
        if i.issued_pdf or (i.status in archive.ARCHIVED and not archive.documents_purged(i)):
            name = f"rechnungen/{_safe(i.display_number)}.pdf"
            if not i.issued_pdf:
                archive.archived_pdf(i)  # legt die ausgegebene Fassung beim ersten Abruf ab
            path = add_file(name, i.issued_pdf)
        inv.add(
            i.display_number,
            _date(i.date),
            _date(i.due_date),
            i.recipient_name.splitlines()[0] if i.recipient_name else "",
            i.subject,
            _money(i.total),
            _money(i.paid),
            german(i.get_status_display),
            _stamp(i.cancelled_at),
            i.dunning_level,
            path,
            i.issued_pdf_sha256,
            i.document_kind,
            _money(i.prepaid),
            i.cancellation_number if i.status == "cancelled" else "",
            _date(i.cancellation_date) if i.cancellation_date else "",
            i.cancel_reason,
            add_file(f"rechnungen/{_safe(i.cancellation_number)}.pdf", i.cancellation_pdf)
            if i.cancellation_pdf
            else "",
            i.cancellation_pdf_sha256,
        )
    lines = Table(
        "rechnungsposten.csv",
        "Rechnungsposten",
        "Posten der Rechnungen (Bruttobeträge, enthaltene Umsatzsteuer nach Satz)",
        _columns("Rechnungsnummer", "Text", "Zusatz", "Betrag", "USt-Satz", num=("Betrag",)),
    )
    for line in (
        InvoiceLine.objects.filter(invoice__in=invoices)
        .select_related("invoice__organization")
        .order_by("invoice__year", "invoice__number", "position", "pk")
    ):
        lines.add(
            line.invoice.display_number,
            line.text,
            line.detail,
            _money(line.amount),
            f"{line.vat_rate:.2f}".replace(".", ",") if line.vat_rate else "",
        )
    pay = Table(
        "zahlungen.csv",
        "Zahlungen",
        "Zahlungseingänge zu Rechnungen mit Datum im Geschäftsjahr",
        _columns(
            "Rechnungsnummer",
            "Datum",
            "Betrag",
            "Zahlungsweg",
            "Buchungsnummer",
            num=("Betrag",),
            date=("Datum",),
        ),
    )
    for p in (
        Payment.objects.filter(organization=org, date__gte=start, date__lte=end)
        .select_related("invoice__organization", "booking__organization")
        .order_by("date", "pk")
    ):
        pay.add(
            p.invoice.display_number,
            _date(p.date),
            _money(p.amount),
            german(p.get_method_display),
            p.booking.display_number,
        )
    dun = Table(
        "mahnungen.csv",
        "Mahnungen",
        "Mahnungen mit Datum im Geschäftsjahr",
        _columns(
            "Rechnungsnummer",
            "Stufe",
            "Bezeichnung",
            "Datum",
            "neue Zahlungsfrist",
            "Mahngebühr",
            "verschickt",
            "Datei",
            "SHA-256 Datei",
            num=("Mahngebühr",),
            date=("Datum", "neue Zahlungsfrist"),
        ),
    )
    for d in (
        Dunning.objects.filter(organization=org, date__gte=start, date__lte=end)
        .select_related("invoice__organization")
        .order_by("date", "pk")
    ):
        dun.add(
            d.invoice.display_number,
            d.level,
            d.name,
            _date(d.date),
            _date(d.due_date),
            _money(d.fee),
            _stamp(d.sent_at),
            add_file(f"mahnungen/{d.pk}.pdf", d.issued_pdf) if d.issued_pdf else "",
            d.issued_pdf_sha256,
        )
    runs = Table(
        "lastschriften.csv",
        "Lastschriftläufe",
        "SEPA-Lastschriftläufe mit Einzugsdatum im Geschäftsjahr; Datei = erzeugte pain.008",
        _columns(
            "Lauf",
            "Einzugsdatum",
            "Konto",
            "Message-ID",
            "Status",
            "Summe",
            "Datei",
            "SHA-256 Datei",
            num=("Summe",),
            date=("Einzugsdatum",),
        ),
    )
    items = Table(
        "lastschriftposten.csv",
        "Lastschriften",
        "Einzelne Lastschriften der Läufe",
        _columns(
            "Lauf",
            "Rechnungsnummer",
            "Betrag",
            "Sequenz",
            "End-to-End-Referenz",
            "Mandatsreferenz",
            num=("Betrag",),
        ),
    )
    run_list = list(
        DebitRun.objects.filter(
            organization=org, collection_date__gte=start, collection_date__lte=end
        )
        .select_related("account")
        .order_by("collection_date", "pk")
    )
    for r in run_list:
        path, digest = "", ""
        if r.xml:
            content = r.xml.encode("utf-8")
            path = f"lastschriften/{r.collection_date:%Y-%m-%d}_{r.pk}.xml"
            add(path, content)
            digest = hashlib.sha256(content).hexdigest()
        runs.add(
            r.pk,
            _date(r.collection_date),
            r.account.name,
            r.message_id,
            german(r.get_status_display),
            _money(r.total),
            path,
            digest,
        )
    for it in (
        DebitItem.objects.filter(run__in=run_list)
        .select_related("invoice__organization", "mandate")
        .order_by("run_id", "pk")
    ):
        items.add(
            it.run_id,
            it.invoice.display_number,
            _money(it.amount),
            it.sequence,
            it.end_to_end_id,
            it.mandate.reference,
        )
    return [inv, lines, pay, dun, runs, items]


def _einvoices(org, start, end, add, add_file) -> list[Table]:
    return [export_table(org, start, end, add_file)]


def register() -> None:
    gobd_export.register_tables("billing", 10, tables)
    gobd_export.register_tables("billing.einvoices", 20, _einvoices)
