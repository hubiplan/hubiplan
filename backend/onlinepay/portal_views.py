"""Online-Bezahlung im Mitgliederbereich und Anstoß des Anbieters.

- ``portal/<Zugang>/invoices/<Rechnung>/pay/``: GET ob und wie online bezahlt werden kann,
  POST Bezahlvorgang anlegen, Antwort mit der Adresse der Bezahlseite
- ``portal/<Zugang>/invoices/<Rechnung>/pay/check/``: POST Stand beim Anbieter abfragen
  (nach der Rückkehr von der Bezahlseite)
- ``public/pay/hook/<Kennung>/``: Anstoß des Anbieters. Der Inhalt wird nicht ausgewertet;
  HUBIplan gleicht nur die offenen Vorgänge der Einheit beim Anbieter ab.

Bezahlen darf, wer die Rechnungen des Mitglieds sehen darf; bezahlt wird beim Anbieter des
Vereins, der die Rechnung ausgestellt hat.
"""

from __future__ import annotations

from urllib.parse import urlencode

from django.conf import settings
from django.core.exceptions import ValidationError
from django.http import Http404
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from audit.log import record
from billing.portal_views import _billing_on, _can_see_invoices, _own
from billing.units import portal_issuers
from core.ratelimit import TooMany, client_ip, too_many
from core.tenancy import rls_bypass, tenant_context
from memberaccess.access import _portal_access

from . import services
from .models import OnlinePayment, ProviderConfig

# Bezahlvorgänge je Konto: höchstens so viele in diesem Zeitraum (Sekunden)
START_RATE = (10, 3600)
# Anstöße je Adresse und Minute
HOOK_RATE = (60, 60)


def _invoice(request, access_id: int, pk: int):
    """Rechnung des Mitglieds und ausstellende Einheit; sonst 404."""
    access = _portal_access(request.user, access_id)
    club = access.organization
    if not _can_see_invoices(access, request.user) or not _billing_on(club):
        raise Http404
    for issuer in portal_issuers(club) or [club]:
        with tenant_context(issuer.pk, request.user.pk):
            invoice = _own(issuer, access).filter(pk=pk).first()
        if invoice is not None:
            return access, issuer, invoice
    raise Http404


def _return_url(access_id: int, invoice_id: int) -> str:
    query = urlencode({"bezahlt": invoice_id, "zugang": access_id})
    return f"{settings.FRONTEND_URL.rstrip('/')}/mein-bereich/rechnungen?{query}"


class PortalPayView(APIView):
    def get(self, request, access_id: int, pk: int):
        _access, issuer, invoice = _invoice(request, access_id, pk)
        with tenant_context(issuer.pk, request.user.pk):
            return Response(services.pay_info(invoice))

    def post(self, request, access_id: int, pk: int):
        key = f"onlinepay-start:{request.user.pk}"
        if too_many(key, *START_RATE):
            raise TooMany(key, "aufrufe")
        _access, issuer, invoice = _invoice(request, access_id, pk)
        with tenant_context(issuer.pk, request.user.pk):
            try:
                op = services.start(invoice, request.user, _return_url(access_id, invoice.pk))
            except ValidationError as exc:
                raise services.as_drf(exc) from exc
            record(
                issuer,
                request.user,
                "create",
                op,
                {"invoice": invoice.display_number, "amount": f"{op.amount:.2f}"},
            )
            return Response({"url": op.checkout_url, **services.pay_info(invoice)}, status=201)


class PortalPayCheckView(APIView):
    def post(self, request, access_id: int, pk: int):
        _access, issuer, invoice = _invoice(request, access_id, pk)
        with tenant_context(issuer.pk, request.user.pk):
            latest = invoice.online_payments.first()
            for op in invoice.online_payments.filter(status=OnlinePayment.Status.OPEN):
                services.sync(op)
            invoice.refresh_from_db()
            if latest is not None:
                latest.refresh_from_db()
            return Response(
                {
                    "status": latest.status if latest else "",
                    "status_label": latest.get_status_display() if latest else "",
                    "invoice_status": invoice.status,
                    "outstanding": f"{invoice.outstanding:.2f}",
                    **services.pay_info(invoice),
                }
            )


class PayHookView(APIView):
    authentication_classes: list = []
    permission_classes = [AllowAny]

    def post(self, request, token: str):
        key = f"onlinepay-hook:{client_ip(request)}"
        if too_many(key, *HOOK_RATE):
            raise TooMany(key, "aufrufe")
        with rls_bypass():
            cfg = (
                ProviderConfig.objects.select_related("organization")
                .filter(hook_token=token, active=True)
                .first()
            )
        if cfg is None or not cfg.organization.is_active:
            raise Http404
        with tenant_context(cfg.organization_id, None):
            services.sync_open(cfg.organization)
        return Response(status=200)
