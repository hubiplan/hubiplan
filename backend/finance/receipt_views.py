"""Belege zu Buchungen: hochladen, als E-Rechnung lesen, ansehen und löschen."""

from __future__ import annotations

from django.db import transaction
from django.db.models import Q
from django.http import FileResponse, HttpResponse
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers, status
from rest_framework.response import Response
from rest_framework.views import APIView

from audit.log import record
from core.files import delete_on_commit
from core.virenscan import ensure_released

from .models import (
    Booking,
    Receipt,
)
from .receipts import (
    attach_receipt,
    read_for_booking,
    receipt_deletable,
)
from .serializers import (
    ReceiptSerializer,
)
from .views import (
    FinanceMixin,
)
from .year_closing import _ensure_open


class ReceiptUploadView(FinanceMixin, APIView):
    """POST: Beleg (Foto oder PDF) an eine Buchung hängen."""

    # Eingehende Dateien: bei ausgefallenem Scanner in Quarantäne statt abgelehnt
    virus_quarantine = True

    @transaction.atomic
    def post(self, request, org_id: int, pk: int):
        booking = get_object_or_404(Booking, organization=self.org, pk=pk)
        _ensure_open(self.org, booking.year)
        receipt = attach_receipt(self.org, booking, request.FILES.get("file"), request.user)
        return Response(ReceiptSerializer(receipt).data, status=status.HTTP_201_CREATED)


class EInvoiceReadView(FinanceMixin, APIView):
    """POST (Datei): Beleg lesen, Buchungsvorschlag liefern; nichts wird gespeichert.

    E-Rechnungen (XML, ZUGFeRD) werden ausgelesen, Fotos und andere PDFs über die lokale
    Belegerkennung (finance/belegerkennung.py)."""

    def post(self, request, org_id: int):
        return Response(read_for_booking(request.FILES.get("file")))


class ReceiptView(FinanceMixin, APIView):
    """GET: Beleg anzeigen · DELETE: Beleg entfernen."""

    def get_receipt(self, pk: int) -> Receipt:
        return get_object_or_404(Receipt, organization=self.org, pk=pk)

    def get(self, request, org_id: int, pk: int):
        receipt = self.get_receipt(pk)
        xml = receipt.content_type == "application/xml"
        if xml and request.query_params.get("ansicht") == "1" and receipt.einvoice:
            # Lesbare Ansicht der E-Rechnung; die XML-Datei bleibt das Original
            from . import einvoice

            response = HttpResponse(
                einvoice.render(receipt.einvoice, self.org.name), content_type="application/pdf"
            )
            response["Content-Disposition"] = 'inline; filename="e-rechnung-ansicht.pdf"'
            response["Cache-Control"] = "private, no-store"
            return response

        ensure_released(receipt.file)
        response = FileResponse(
            receipt.file.open("rb"),
            content_type=receipt.content_type,
            # XML nie im Browser darstellen (könnte Skript enthalten), nur herunterladen
            as_attachment=xml or request.query_params.get("download") == "1",
            filename=receipt.name,
        )
        response["Cache-Control"] = "private, max-age=3600"
        response["X-Content-Type-Options"] = "nosniff"
        return response

    @transaction.atomic
    def delete(self, request, org_id: int, pk: int):
        receipt = self.get_receipt(pk)
        from .models import CashReceipt

        if CashReceipt.objects.filter(Q(document=receipt) | Q(cancel_document=receipt)).exists():
            raise serializers.ValidationError(
                gettext("Das ist das PDF einer unterschriebenen Quittung. Es bleibt erhalten.")
            )
        if receipt.hidden_at:
            raise serializers.ValidationError(gettext("Der Beleg ist schon ausgeblendet."))
        if not receipt_deletable(receipt, request.user):
            # Abgeschlossenes Jahr: auch Ausblenden ändert, was die Prüfung sieht
            _ensure_open(self.org, receipt.booking.year)
            # Aufbewahrungspflicht (§ 147 AO): ausblenden statt löschen, mit Grund
            reason = " ".join(str(request.data.get("reason") or "").split())
            if len(reason) < 3:
                raise serializers.ValidationError(
                    {
                        "reason": gettext(
                            "Belege werden nicht gelöscht, nur ausgeblendet. Bitte einen Grund "
                            "angeben (z. B. „falsche Datei, richtiger Beleg folgt“)."
                        )
                    }
                )
            receipt.hidden_at = timezone.now()
            receipt.hidden_by = request.user
            receipt.hidden_reason = reason[:300]
            receipt.save(update_fields=["hidden_at", "hidden_by", "hidden_reason"])
            record(
                self.org,
                request.user,
                "update",
                receipt,
                {
                    "Beleg ausgeblendet": [
                        f"{receipt.name} zu Buchung {receipt.booking.display_number}",
                        reason[:300],
                    ]
                },
            )
            return Response(ReceiptSerializer(receipt).data)
        _ensure_open(self.org, receipt.booking.year)
        record(
            self.org,
            request.user,
            "delete",
            receipt,
            {"Beleg": [f"{receipt.name} zu Buchung {receipt.booking.display_number}", None]},
        )
        delete_on_commit(receipt.file)
        receipt.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
