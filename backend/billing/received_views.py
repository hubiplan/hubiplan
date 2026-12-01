"""Rechnungen des Dachverbands an den Verein."""

from __future__ import annotations

from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework.exceptions import NotFound, PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import OrgScopedMixin
from access.catalog import BILLING_VIEW, FINANCE_VIEW
from organizations.models import Organization

from .models import (
    Invoice,
)
from .serializers import (
    InvoiceDetailSerializer,
)
from .views import (
    invoice_pdf_response,
)


class ReceivedInvoicesMixin(OrgScopedMixin):
    """Lesen dürfen Kassierer: Recht für Beiträge oder für die Kasse."""

    allowed_org_types = (Organization.Type.CLUB,)

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not {BILLING_VIEW, FINANCE_VIEW} & self.org_permissions:
            raise PermissionDenied(gettext("Dafür fehlt dir die Berechtigung."))

    def federation_qs(self):
        fed = self.org.parent
        if fed is None or fed.type != Organization.Type.FEDERATION:
            return None, Invoice.objects.none()
        return fed, Invoice.objects.filter(
            organization=fed,
            club=self.org,
            status__in=(Invoice.Status.OPEN, Invoice.Status.PAID, Invoice.Status.CANCELLED),
        ).select_related("organization", "club", "run")


class ReceivedInvoicesView(ReceivedInvoicesMixin, APIView):
    def get(self, request, org_id: int):
        from core.tenancy import tenant_context

        fed, _ = self.federation_qs()
        if fed is None:
            return Response({"federation": None, "invoices": []})
        with tenant_context(fed.pk, request.user.pk):
            _, qs = self.federation_qs()
            qs = qs.prefetch_related("lines", "dunnings", "payments__booking__account")
            data = InvoiceDetailSerializer(qs.order_by("-date", "-pk"), many=True).data
        return Response({"federation": fed.name, "invoices": data})


class ReceivedInvoicePdfView(ReceivedInvoicesMixin, APIView):
    def get(self, request, org_id: int, pk: int):
        from core.tenancy import tenant_context

        fed, _ = self.federation_qs()
        if fed is None:
            raise NotFound()
        with tenant_context(fed.pk, request.user.pk):
            _, qs = self.federation_qs()
            invoice = get_object_or_404(qs, pk=pk)
            # Ausgegebene Fassung wie beim Dachverband selbst (Audit 02.11. BP-F02)
            return invoice_pdf_response(invoice, request.query_params.get("download") == "1")
