"""Ausgestellte E-Rechnungen (Leistungsrechnungen); der Eingang liegt in incoming/views.py."""

from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from django.http import HttpResponse
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import serializers, status
from rest_framework.decorators import action
from rest_framework.exceptions import NotFound
from rest_framework.response import Response

from audit.log import record
from core import idempotency
from core.versioning import check_request
from finance import einvoice_validator
from finance.models import Category, Project
from partners.models import BusinessPartner

from . import einvoice_services, einvoice_xml
from .einvoice_schema import CommercialInvoiceSerializer
from .models import Invoice
from .sending import _as_drf
from .serializers import InvoiceDetailSerializer
from .views import INVOICE_STALE, InvoiceViewSet


def file_response(data, content_type, filename):
    response = HttpResponse(data, content_type=content_type)
    response["Content-Disposition"] = f'attachment; filename="{filename}"'
    response["Cache-Control"] = "private, no-store"
    response["X-Content-Type-Options"] = "nosniff"
    return response


class ElectronicInvoiceViewSet(InvoiceViewSet):
    """Gleiche Rechnungen, Nummern, Zahlungen und Rechte; eigener strukturierter Editor."""

    def get_queryset(self):
        qs = super().get_queryset().exclude(electronic_data={})
        if self.action == "advances":
            qs = qs.filter(document_kind="advance", status__in=["open", "paid"], paid__gt=0)
            for field in ["partner", "project"]:
                value = self.request.query_params.get(field)
                if value and value.isdigit():
                    qs = qs.filter(**{field + "_id": int(value)})
            if not self.request.query_params.get("project"):
                qs = qs.filter(project__isnull=True)
        return qs

    @action(detail=False, methods=["get"])
    def advances(self, request, org_id):
        return Response(InvoiceDetailSerializer(self.get_queryset()[:100], many=True).data)

    @action(detail=True, methods=["get", "post"])
    def hybrid(self, request, org_id, pk):
        from . import hybrid

        document = "cancellation" if request.query_params.get("cancellation") == "1" else "invoice"
        try:
            if request.method == "POST":
                with transaction.atomic():
                    invoice = self._locked_object()
                    if document == "cancellation" and invoice.status != "cancelled":
                        raise NotFound()
                    hybrid.create(invoice, document)
                return self._detail(invoice)
            invoice = self.get_object()
            if not invoice.hybrid_artifacts.filter(document=document).exclude(pdf="").exists():
                raise NotFound()
            pdf = hybrid.read(invoice, document)
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc
        suffix = "-S" if document == "cancellation" else ""
        return file_response(
            pdf, "application/pdf", f"{invoice.display_number}{suffix}-zugferd.pdf"
        )

    @action(detail=True, methods=["get", "post"])
    def delivery(self, request, org_id, pk):
        from . import delivery

        invoice = self.get_object()
        try:
            if request.method == "GET":
                return Response(delivery.overview(invoice))
            document = serializers.ChoiceField(choices=["invoice", "cancellation"]).run_validation(
                request.data.get("document", "invoice")
            )
            operation = serializers.ChoiceField(choices=["send", "refresh"]).run_validation(
                request.data.get("operation", "send")
            )
            result = delivery.dispatch(invoice, document, operation)
            record(
                self.org,
                request.user,
                "update",
                invoice,
                {"E-Rechnungsversand": [None, result["status"]]},
            )
            return Response(result)
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc

    def _save_commercial(self, invoice, request):
        serializer = CommercialInvoiceSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        category = get_object_or_404(
            Category, organization=self.org, pk=data["payment_category"], is_active=True
        )
        if not category.allows("income"):
            raise serializers.ValidationError(gettext("Die Kategorie gilt nicht für Einnahmen."))
        invoice.payment_category = category
        partner = get_object_or_404(
            BusinessPartner,
            organization=self.org,
            pk=data["partner"],
            is_active=True,
            is_customer=True,
        )
        project = (
            get_object_or_404(Project, organization=self.org, pk=data["project"])
            if data["project"]
            else None
        )
        try:
            einvoice_services.save_draft(invoice, data, partner, project)
            if hasattr(invoice, "performanceaccount"):
                if invoice.document_kind == "advance":
                    raise serializers.ValidationError(
                        gettext(
                            "Für die Auftrittsabrechnung bitte Rechnung oder "
                            "Schlussrechnung wählen."
                        )
                    )
                account = invoice.performanceaccount
                if (
                    invoice.partner_id != account.performance.customer_id
                    or invoice.total != account.fee + account.travel + account.extras
                ):
                    raise serializers.ValidationError(
                        gettext("Kunde und Bruttobetrag müssen zur Auftrittsvereinbarung passen.")
                    )
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc

    @transaction.atomic
    def create(self, request, org_id):
        claim = idempotency.claim(request, f"billing.electronic.new.{self.org.pk}", required=True)
        if claim.done:
            return self._detail(get_object_or_404(self.get_queryset(), pk=claim.result["invoice"]))
        invoice = Invoice(organization=self.org, created_by=request.user)
        self._save_commercial(invoice, request)
        claim.remember({"invoice": invoice.pk})
        record(self.org, request.user, "create", invoice, {"E-Rechnung": [None, "Entwurf"]})
        return Response(InvoiceDetailSerializer(invoice).data, status=status.HTTP_201_CREATED)

    @transaction.atomic
    def partial_update(self, request, org_id, pk):
        invoice = self._locked_object()
        check_request(request, invoice, INVOICE_STALE)
        if invoice.status != Invoice.Status.DRAFT:
            raise serializers.ValidationError(
                gettext("Festgeschriebene E-Rechnungen sind unveränderbar.")
            )
        self._save_commercial(invoice, request)
        record(
            self.org,
            request.user,
            "update",
            invoice,
            {"E-Rechnung": ["Entwurf", "Entwurf bearbeitet"]},
        )
        return self._detail(invoice)

    @action(detail=True, methods=["post"])
    def validate(self, request, org_id, pk):
        invoice = self.get_object()
        if invoice.status != Invoice.Status.DRAFT:
            return Response(invoice.electronic_artifact.report)
        from .advances import ensure_current

        try:
            ensure_current(invoice)
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc
        report, _ = einvoice_validator.validate(einvoice_xml.generate(invoice))
        return Response(report)

    @action(detail=True, methods=["get"])
    def xml(self, request, org_id, pk):
        invoice = self.get_object()
        try:
            part = "cancellation_xml" if request.query_params.get("cancellation") == "1" else "xml"
            if part == "cancellation_xml" and invoice.status != "cancelled":
                raise NotFound()
            data = einvoice_services.read_artifact(invoice, part)
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc
        suffix = "-S" if part == "cancellation_xml" else ""
        return file_response(data, "application/xml", f"{invoice.display_number}{suffix}.xml")

    @action(detail=True, methods=["get"])
    def report(self, request, org_id, pk):
        try:
            data = einvoice_services.read_artifact(self.get_object(), "report_xml")
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc
        return file_response(data, "application/xml", "validation.xml")
