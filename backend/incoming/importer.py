"""Eine eingehende Rechnung in den Rechnungseingang übernehmen.

Gemeinsamer Weg für das Hochladen (views.py) und das Rechnungspostfach
(mail.py): Original speichern, XML auslesen, Dublettenschutz je Verein über den
SHA-256 der Datei, KoSIT-Prüfung im Hintergrund (check.py).

Gewöhnliche Rechnungen (PDF ohne eingebettete Rechnungsdaten, Foto oder Scan) werden nur beim
Hochladen angenommen (``plain=True``). Sie haben keine technische Prüfung; Rechnungssteller,
Nummer und Betrag trägt jemand von Hand ein (``PLAIN_FIELDS`` in ``data``).
"""

from __future__ import annotations

import hashlib

from django.core.files.base import ContentFile
from django.db import connection
from django.utils.translation import gettext

from audit.log import record
from core import filecheck
from finance import belegerkennung, einvoice, einvoice_validator, services
from finance.models import Receipt
from finance.services import lock_bank_sources

from . import check as incoming_check
from .models import IncomingInvoice

# Größte Datei, die das Hochladen und das Postfach annehmen
MAX_BYTES = 15 * 1024 * 1024


# Dateiarten gewöhnlicher Rechnungen (wie Belege der Kasse) und ihre Endung im Speicher
PLAIN_TYPES = {
    "application/pdf": "pdf",
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/heic": "heic",
}

# Angaben, die bei einer gewöhnlichen Rechnung von Hand eingetragen werden
PLAIN_FIELDS = ("seller", "number", "date", "due_date", "payable", "credit_note")


def plain_report() -> dict:
    """Gewöhnliche Rechnung: nichts technisch zu prüfen."""
    return {"status": "plain", "validator": "", "messages": []}


def is_plain(item: IncomingInvoice) -> bool:
    return (item.report or {}).get("status") == "plain"


def recognize_plain(raw: bytes) -> dict:
    """Vorschlag der Belegerkennung für eine gewöhnliche Rechnung (Foto, PDF ohne E-Rechnung).

    Liegt als ``data["recognized"]`` am Eingang, bis jemand die Angaben speichert; leer, wenn
    nichts erkannt wurde oder die Datei eine E-Rechnung enthält."""
    sniffed = "application/pdf" if raw.startswith(b"%PDF") else (filecheck.sniff(raw) or "")
    if sniffed not in PLAIN_TYPES:
        return {}
    if sniffed == "application/pdf":
        try:
            if einvoice.xml_from_pdf(raw):
                return {}
        except (einvoice.EInvoiceError, ValueError, RuntimeError):
            return {}
    erkannt = belegerkennung.erkennen(raw, sniffed)
    if not erkannt:
        return {}
    return {
        "seller": erkannt["seller"],
        "number": erkannt["number"],
        "date": erkannt["date"],
        "payable": erkannt["amount"],
    }


def extension(content_type: str) -> str:
    return PLAIN_TYPES.get(content_type, "xml")


def safe_name(name: str) -> str:
    return (name or "").rsplit("/", 1)[-1].rsplit("\\", 1)[-1].strip()[:200] or "rechnung"


def store(
    org, raw: bytes, name: str, user=None, mail=None, *, plain: bool = False
) -> tuple[IncomingInvoice, bool]:
    """Datei übernehmen. Gibt den Eingang zurück und ob er neu angelegt wurde.

    Mit ``plain`` wird ein PDF ohne Rechnungsdaten oder ein Foto als gewöhnliche Rechnung
    abgelegt; sonst entsteht daraus wie bisher ein Eingang mit fehlgeschlagener Prüfung.

    Nur innerhalb einer Transaktion im Kontext des Vereins aufrufen.
    """
    if not connection.in_atomic_block:
        raise RuntimeError("Eingang nur innerhalb einer Transaktion übernehmen.")
    digest = hashlib.sha256(raw).hexdigest()
    # Belegerkennung vor der Sperre: sie kann einige Sekunden dauern
    known = IncomingInvoice.objects.filter(organization=org, sha256=digest).exists()
    recognized = recognize_plain(raw) if plain and not known else {}
    # Gleichzeitige Wiederholungen serialisieren, ohne externe Daten als Sperrschlüssel.
    lock_bank_sources(org)
    existing = IncomingInvoice.objects.filter(organization=org, sha256=digest).first()
    if existing:
        return existing, False
    content_type = "application/pdf" if raw.startswith(b"%PDF") else "application/xml"
    sniffed = filecheck.sniff(raw)
    if plain and sniffed in PLAIN_TYPES and sniffed != "application/pdf":
        content_type = sniffed
    data, xml = {}, b""
    report, report_xml = einvoice_validator.failed(
        gettext("Keine unterstützte E-Rechnung erkannt.")
    )
    plain_data = {"currency": "EUR", **({"recognized": recognized} if recognized else {})}
    if content_type.startswith("image/"):
        data, report = plain_data, plain_report()
    else:
        try:
            xml = einvoice.xml_from_pdf(raw) if content_type == "application/pdf" else raw
            if xml:
                data = einvoice.as_json(einvoice.parse_xml(xml))
                report, report_xml = incoming_check.pending_report(), b""
            elif plain and content_type == "application/pdf":
                data, report = plain_data, plain_report()
        except (einvoice.EInvoiceError, ValueError, RuntimeError) as exc:
            report, report_xml = einvoice_validator.failed(str(exc))
    pending = report["status"] == "pending"
    item = IncomingInvoice.objects.create(
        organization=org,
        name=safe_name(name),
        sha256=digest,
        content_type=content_type,
        data=data,
        report=report,
        validation="pending" if pending else "done",
        created_by=user if user is not None and user.is_authenticated else None,
        mail=mail,
    )
    item.original.save(f"original.{extension(content_type)}", ContentFile(raw), save=False)
    if xml:
        item.xml.save("invoice.xml", ContentFile(xml), save=False)
    if report_xml:
        item.report_xml.save("validation.xml", ContentFile(report_xml), save=False)
    item.save()
    changes = {"Rechnungseingang": [None, item.name]}
    if mail is not None:
        changes["Per Mail von"] = [None, mail.sender]
    record(org, user, "create", item, changes)
    if pending:
        incoming_check.schedule(org.pk)
    return item, True


def _as_drf(exc) -> Exception:
    from rest_framework import serializers

    if hasattr(exc, "message_dict"):
        return serializers.ValidationError(exc.message_dict)
    return serializers.ValidationError({"detail": " ".join(exc.messages)})


def link_booking(org, user, item, booking) -> None:
    """Freigegebene Eingangsrechnung einer vorhandenen Buchung zuordnen (einmalig).

    Die Buchung übernimmt den Geschäftspartner und bekommt eine eigene Kopie des Belegs."""
    from decimal import Decimal

    from django.core.exceptions import ValidationError as DjangoValidationError
    from rest_framework import serializers

    if item.booking_id or item.status != "approved":
        raise serializers.ValidationError(
            gettext("Bitte die Rechnung zuerst freigeben; eine Zuordnung ist nur einmal möglich.")
        )
    try:
        services.ensure_open(org, date=booking.date)
    except DjangoValidationError as exc:
        raise _as_drf(exc) from exc
    expected_kind = "income" if item.data.get("credit_note") else "expense"
    if (
        hasattr(booking, "performance_expense")
        or booking.kind != expected_kind
        or booking.cancels_id
        or hasattr(booking, "cancellation")
        or item.data.get("currency") != "EUR"
        or booking.amount != Decimal(item.data["payable"])
        or IncomingInvoice.objects.filter(booking=booking).exists()
    ):
        raise serializers.ValidationError(
            gettext(
                "Buchungsart, Währung oder Betrag passen nicht, "
                "oder die Buchung ist bereits zugeordnet."
            )
        )
    item.booking = booking
    item.save(update_fields=["booking"])
    if item.partner_id and not booking.partner_id:
        # Konzept P3: die Buchung übernimmt den Geschäftspartner
        booking.partner_id = item.partner_id
        booking.save(update_fields=["partner"])
    # Eigene unveränderte Kopie: unterschiedliche Fristen dürfen nicht das
    # Original im Rechnungseingang über den Kassenbeleg entfernen.
    receipt = Receipt(
        organization=org,
        booking=booking,
        name=item.name,
        content_type=item.content_type,
        size=item.original.size,
        uploaded_by=user,
        # Von Hand eingetragene Angaben sind keine ausgelesene E-Rechnung
        einvoice={} if is_plain(item) else item.data,
    )
    with item.original.open("rb") as stream:
        receipt.file.save(
            f"invoice.{extension(item.content_type)}",
            ContentFile(stream.read()),
            save=False,
        )
    receipt.save()
    record(org, user, "update", item, {"Buchung": [None, booking.display_number]})
