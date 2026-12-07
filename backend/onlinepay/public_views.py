"""Öffentliche Spendenseite: ``/api/public/donate/<Kennung>/``.

- GET: Angaben für die Spendenseite (Verein, Anbieter, Beträge, ob eine Zuwendungsbestätigung
  möglich ist); 404, wenn der Verein keine Spenden über die Webseite anbietet.
- POST: Spende anlegen; Antwort mit der Adresse der Bezahlseite des Anbieters.
- ``check/`` POST mit ``token``: Stand nach der Rückkehr von der Bezahlseite.

Ohne Anmeldung erreichbar. Geschützt durch die zufällige Kennung des Vereins, Grenzen je
Adresse und dadurch, dass HUBIplan den Stand selbst beim Anbieter abfragt.
"""

from __future__ import annotations

from django.core.exceptions import ValidationError
from django.http import Http404
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from audit.log import record
from core.ratelimit import TooMany, client_ip, too_many
from core.tenancy import rls_bypass, tenant_context

from . import donations, services
from .models import OnlinePayment, ProviderConfig

# Spenden je Adresse: höchstens so viele in diesem Zeitraum (Sekunden)
START_RATE = (10, 3600)
CHECK_RATE = (60, 600)


def _config(key: str) -> ProviderConfig:
    with rls_bypass():
        cfg = ProviderConfig.objects.select_related("organization").filter(donation_key=key).first()
    if cfg is None or not cfg.organization.is_active or not donations.ready(cfg):
        raise Http404
    return cfg


class PublicDonateView(APIView):
    authentication_classes: list = []
    permission_classes = [AllowAny]

    def get(self, request, key: str):
        cfg = _config(key)
        with tenant_context(cfg.organization_id, None):
            return Response(donations.public_info(cfg))

    def post(self, request, key: str):
        limit = f"onlinepay-donate:{client_ip(request)}"
        if too_many(limit, *START_RATE):
            raise TooMany(limit, "aufrufe")
        cfg = _config(key)
        with tenant_context(cfg.organization_id, None):
            try:
                op = donations.start(cfg, request.data)
            except ValidationError as exc:
                raise services.as_drf(exc) from exc
            record(cfg.organization, None, "create", op, {"Spende": f"{op.amount:.2f}"})
            return Response({"url": op.checkout_url}, status=201)


class PublicDonateCheckView(APIView):
    authentication_classes: list = []
    permission_classes = [AllowAny]

    def post(self, request, key: str):
        limit = f"onlinepay-donate-check:{client_ip(request)}"
        if too_many(limit, *CHECK_RATE):
            raise TooMany(limit, "aufrufe")
        cfg = _config(key)
        token = str(request.data.get("token") or "")[:32]
        with tenant_context(cfg.organization_id, None):
            op = OnlinePayment.objects.filter(
                organization=cfg.organization,
                kind=OnlinePayment.Kind.DONATION,
                public_token=token,
            ).first()
            if not token or op is None:
                raise Http404
            op = services.sync(op)
            return Response(
                {
                    "status": op.status,
                    "status_label": op.get_status_display(),
                    "amount": f"{op.amount:.2f}",
                }
            )
