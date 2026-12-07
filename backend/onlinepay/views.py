"""Online-Bezahlung: Einrichtung und Vorgänge in der Verwaltung.

- ``billing/online-payment/``: Anbieter, Zugangsdaten, Konto (GET, PUT)
- ``billing/online-payment/check/``: Verbindung prüfen (POST)
- ``billing/online-payment/payments/``: letzte Vorgänge (GET), offene abgleichen (POST)

Zugangsdaten ändern und prüfen verlangt einen frischen zweiten Faktor; die Zugangsdaten
verlassen den Server nie wieder (nur „hinterlegt“).
"""

from __future__ import annotations

from django.core.exceptions import ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from access.catalog import BILLING_EDIT
from accounts import step_up
from audit.log import record
from billing.views import BillingMixin

from . import services


class Base(BillingMixin, APIView):
    def data(self) -> dict:
        cfg = services.config_for(self.org)
        return {
            **services.config_data(self.org, cfg),
            **services.choices(self.org),
            "can_edit": BILLING_EDIT in self.org_permissions,
        }


class OnlinePaymentView(Base):
    def get(self, request, org_id: int):
        return Response(self.data())

    def put(self, request, org_id: int):
        step_up.require(request)
        before = services.config_for(self.org)
        data = request.data if isinstance(request.data, dict) else {}
        try:
            cfg = services.save_config(self.org, request.user, data)
        except ValidationError as exc:
            raise services.as_drf(exc) from exc
        if (data.get("credentials") or before is None or before.provider != cfg.provider) and (
            not cfg.check_ok
        ):
            services.run_check(cfg)
        # Protokoll ohne Zugangsdaten
        changes = {
            "provider": cfg.provider,
            "active": cfg.active,
            "account": cfg.account_id,
            "fee_category": cfg.fee_category_id,
            "credentials": sorted((data.get("credentials") or {}).keys()),
        }
        record(self.org, request.user, "update", cfg, changes)
        return Response(self.data())


class OnlinePaymentCheckView(Base):
    def post(self, request, org_id: int):
        step_up.require(request)
        cfg = services.config_for(self.org)
        if cfg is not None:
            services.run_check(cfg)
        return Response(self.data())


class OnlinePaymentListView(Base):
    def get(self, request, org_id: int):
        return Response({"payments": services.payment_rows(self.org)})

    def post(self, request, org_id: int):
        services.sync_open(self.org)
        return Response({"payments": services.payment_rows(self.org)})
