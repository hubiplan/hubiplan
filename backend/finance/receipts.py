"""Belege an Buchungen: Datei prüfen und anhängen, Löschfrist, Quittung zur Buchung (ohne HTTP)."""

from __future__ import annotations

import datetime
import mimetypes

from django.db.models import Q
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers

from audit.log import record
from core import filecheck

from . import belegerkennung, einvoice, services
from .models import (
    Booking,
    Receipt,
)

MAX_RECEIPT_BYTES = 15 * 1024 * 1024


RECEIPT_TYPES = {
    "application/pdf",
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/heic",
    "image/heif",
    # E-Rechnungen (XRechnung, reines XML)
    "application/xml",
    "text/xml",
}


QUITTUNG_LOCKED = (
    "Die Buchung gehört zu einer unterschriebenen Quittung und lässt sich nicht ändern oder "
    "löschen. Bitte die Quittung stornieren."
)


def _quittung_of(booking: Booking):
    """Quittung, zu der die Buchung gehört (Abschluss oder Storno), sonst None."""
    from .models import CashReceipt

    return CashReceipt.objects.filter(Q(booking=booking) | Q(cancel_booking=booking)).first()


def attach_receipt(org, booking: Booking, upload, user) -> Receipt:
    """Beleg prüfen, speichern und protokollieren (Browser und App)."""
    if upload is None:
        raise serializers.ValidationError({"file": gettext("Bitte eine Datei wählen.")})
    if upload.size > MAX_RECEIPT_BYTES:
        raise serializers.ValidationError({"file": gettext("Die Datei ist größer als 15 MB.")})
    content_type = (upload.content_type or mimetypes.guess_type(upload.name)[0] or "").lower()
    if content_type not in RECEIPT_TYPES:
        raise serializers.ValidationError(
            {
                "file": gettext(
                    "Erlaubt sind PDF, Fotos (JPEG, PNG, WebP, HEIC) und E-Rechnungen (XML)."
                )
            }
        )
    head = upload.read(16)
    upload.seek(0)
    if content_type == "application/pdf" and not head.startswith(b"%PDF"):
        raise serializers.ValidationError({"file": gettext("Die Datei ist kein PDF.")})
    if content_type.startswith("image/") and not filecheck.is_image(head):
        # Nicht nur der Angabe des Geräts trauen
        raise serializers.ValidationError({"file": filecheck.image_message()})
    info: dict = {}
    if content_type in ("application/pdf", "application/xml", "text/xml"):
        data = upload.read()
        upload.seek(0)
        try:
            found = einvoice.read(data, content_type)
        except einvoice.EInvoiceError as exc:
            raise serializers.ValidationError({"file": str(exc)}) from exc
        if found:
            info = einvoice.as_json(found)
        if content_type != "application/pdf":
            content_type = "application/xml"
    name = upload.name.rsplit("/", 1)[-1].rsplit("\\", 1)[-1][:200]
    receipt = Receipt(
        organization=org,
        booking=booking,
        name=name,
        content_type=content_type,
        size=upload.size,
        uploaded_by=user,
        einvoice=info,
    )
    receipt.file.save(_safe_name(name), upload, save=False)
    receipt.save()
    record(
        org,
        user,
        "create",
        receipt,
        {"Beleg": [None, f"{name} zu Buchung {booking.display_number}"]},
    )
    return receipt


# Versehentlich hochgeladene Datei: nur kurz danach und nur von derselben Person löschbar
RECEIPT_DELETE_MINUTES = 15


def read_for_booking(upload) -> dict:
    """Beleg lesen (nichts wird gespeichert): Angaben und Buchungsvorschlag.

    E-Rechnungen (XML, ZUGFeRD) werden genau ausgelesen, Fotos und andere PDFs über die lokale
    Belegerkennung (docs/belegerkennung.md)."""
    if upload is None:
        raise serializers.ValidationError({"file": gettext("Bitte eine Datei wählen.")})
    if upload.size > MAX_RECEIPT_BYTES:
        raise serializers.ValidationError({"file": gettext("Die Datei ist größer als 15 MB.")})
    data = upload.read()
    if data.startswith(b"%PDF"):
        content_type = "application/pdf"
    elif filecheck.is_image(data[:32]):
        content_type = "image/*"
    else:
        content_type = "application/xml"
    found = None
    if content_type != "image/*":
        try:
            found = einvoice.read(data, content_type)
        except einvoice.EInvoiceError as exc:
            raise serializers.ValidationError({"file": str(exc)}) from exc
    if found:
        info = einvoice.as_json(found)
        number, seller = info["number"], info["seller"]
        return {
            "einvoice": info,
            "recognized": None,
            "suggestion": {
                "kind": "income" if info["credit_note"] else "expense",
                "date": info["date"],
                "amount": info["payable"],
                "counterparty": seller[:200],
                "reference": number[:100],
                "text": f"Rechnung {number} {seller}".strip()[:200],
            },
        }
    erkannt = belegerkennung.erkennen(data, content_type)
    if not erkannt:
        raise serializers.ValidationError(
            {
                "file": gettext(
                    "Auf dem Beleg war weder Betrag noch Datum zu erkennen. Bitte die "
                    "Angaben von Hand eintragen."
                )
            }
        )
    number, seller = erkannt["number"], erkannt["seller"]
    text = (gettext("Beleg") + f" {number} {seller}").strip() if (number or seller) else ""
    return {
        "einvoice": None,
        "recognized": erkannt,
        "suggestion": {
            "kind": "expense",
            "date": erkannt["date"],
            "amount": erkannt["amount"],
            "counterparty": seller[:200],
            "reference": number[:100],
            "text": text[:200],
        },
    }


def receipt_deletable(receipt: Receipt, user) -> bool:
    if receipt.uploaded_by_id is None or receipt.uploaded_by_id != getattr(user, "pk", None):
        return False
    if timezone.now() - receipt.created_at > datetime.timedelta(minutes=RECEIPT_DELETE_MINUTES):
        return False
    return not services.fixed_reason(receipt.booking)


def _safe_name(name: str) -> str:
    keep = "".join(c if c.isalnum() or c in ".-_" else "_" for c in name)
    return keep[-80:] or "beleg"
