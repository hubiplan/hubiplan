"""Beitragsläufe."""

from __future__ import annotations

import datetime

from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from audit.log import record
from finance import services as finance_services
from members.personsearch import ordered

from . import services
from .models import (
    FeeRun,
    Invoice,
)
from .sending import (
    _as_drf,
    send_invoice,
)
from .serializers import (
    FeeRunSerializer,
    RunCreateSerializer,
)
from .views import (
    BillingMixin,
    _invoice_qs,
    pdf_response,
)


class FeeRunViewSet(BillingMixin, viewsets.ReadOnlyModelViewSet):
    allowed_org_types = BillingMixin.WITHOUT_UNITS
    serializer_class = FeeRunSerializer
    pagination_class = None

    def get_queryset(self):
        return FeeRun.objects.filter(organization=self.org)

    def _detail(self, run: FeeRun, extra: dict | None = None) -> dict:
        # Beträge als Text wie überall in der Schnittstelle (der Feldabgleich prüft das)
        summary = finance_services._money(services.run_summary(run))
        return {**FeeRunSerializer(run).data, "summary": summary, **(extra or {})}

    def list(self, request, *args, **kwargs):
        return Response([self._detail(r) for r in self.get_queryset()])

    def retrieve(self, request, *args, **kwargs):
        return Response(self._detail(self.get_object()))

    def _period(self, data):
        cfg = services.settings_for(self.org)
        try:
            return services.period(self.org, data["year"], cfg.rhythm, data["period"])
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc

    def _household_preview(self, plan, p) -> list[dict]:
        """Rechnungen an Haushalte und Firmen mit Familien- bzw. Firmenbeitrag (H2/H3)."""
        from . import households as hh

        rules = hh.rules_for(self.org) if plan.household_items else {}
        rows = []
        for hh_id, items in plan.household_items.items():
            household = plan.households[hh_id]
            discount, _ = hh.fee_discount(rules.get(household.kind), services.fee_items(items), p)
            rows.append(
                {
                    "id": hh_id,
                    "name": household.name,
                    "kind": household.kind,
                    "members": len(items),
                    "discount": discount,
                    "total": sum((i.total for i in items), services.ZERO) - discount,
                }
            )
        return rows

    @action(detail=False, methods=["post"])
    def preview(self, request, org_id: int):
        ser = RunCreateSerializer(data={"invoice_date": timezone.localdate(), **request.data})
        ser.is_valid(raise_exception=True)
        p = self._period(ser.validated_data)
        exists = FeeRun.objects.filter(
            organization=self.org, start_date=p.start, end_date=p.end
        ).exists()
        if self.is_federation:
            items = services.plan_federation_run(self.org, p)
            return Response(
                finance_services._money(
                    {
                        "label": p.label,
                        "start": p.start,
                        "end": p.end,
                        "exists": exists,
                        "clubs": [
                            {
                                "id": i.club.pk,
                                "name": i.club.display_name,
                                "members": i.members,
                                "total": i.total,
                            }
                            for i in items
                        ],
                        "clubs_total": sum((i.total for i in items), services.ZERO),
                    }
                )
            )
        plan = services.plan_run(self.org, p)
        dept_total = {
            d: sum((i.total for i in items), services.ZERO)
            for d, items in plan.department_items.items()
        }
        return Response(
            finance_services._money(
                {
                    "label": p.label,
                    "start": p.start,
                    "end": p.end,
                    "exists": exists,
                    "members": len(plan.member_items),
                    "members_total": sum((i.total for i in plan.member_items), services.ZERO),
                    "departments": [
                        {
                            "id": d,
                            "name": plan.departments[d].display_name,
                            "members": len(items),
                            "total": dept_total[d],
                        }
                        for d, items in plan.department_items.items()
                    ],
                    "households": self._household_preview(plan, p),
                    "skipped": plan.skipped,
                    "checks": services.preview_checks(self.org, plan),
                }
            )
        )

    @transaction.atomic
    def create(self, request, org_id: int):
        ser = RunCreateSerializer(data=request.data)
        ser.is_valid(raise_exception=True)
        data = ser.validated_data
        p = self._period(data)
        if FeeRun.objects.filter(
            organization=self.org, start_date=p.start, end_date=p.end
        ).exists():
            raise serializers.ValidationError(
                {
                    "period": gettext("Für {label} gibt es schon einen Beitragslauf.").format(
                        label=p.label
                    )
                }
            )
        cfg = services.settings_for(self.org)
        due = data.get("due_date") or data["invoice_date"] + datetime.timedelta(days=cfg.due_days)
        if due < data["invoice_date"]:
            raise serializers.ValidationError(
                {"due_date": gettext("Fällig vor dem Rechnungsdatum?")}
            )
        run = FeeRun.objects.create(
            organization=self.org,
            year=p.year,
            rhythm=p.rhythm,
            period=p.index,
            start_date=p.start,
            end_date=p.end,
            label=p.label,
            invoice_date=data["invoice_date"],
            due_date=due,
            created_by=request.user,
        )
        result = services.build_run(run, request.user)
        record(
            self.org,
            request.user,
            "create",
            run,
            {"Beitragslauf": [None, f"{p.label}: {result['created']} Rechnungsentwürfe"]},
        )
        return Response(self._detail(run, result), status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def rebuild(self, request, org_id: int, pk: int):
        """Entwürfe neu berechnen; Mitglieder ohne festgeschriebene Rechnung kommen dazu."""
        run = self.get_object()
        services.lock_run(run)
        edited = services.edited_drafts(run)
        if edited and request.query_params.get("bestaetigt") != "1":
            # Neu berechnen verwirft Handänderungen an Entwürfen: erst nachfragen
            return Response(
                {
                    "detail": gettext(
                        "{edited} Entwürfe wurden von Hand geändert. Neu berechnen verwirft "
                        "diese Änderungen."
                    ).format(edited=edited),
                    "edited": edited,
                },
                status=status.HTTP_409_CONFLICT,
            )
        result = services.build_run(run, request.user)
        return Response(self._detail(run, result))

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def finalize(self, request, org_id: int, pk: int):
        run = self.get_object()
        services.lock_run(run)
        drafts = list(
            ordered(
                _invoice_qs(self.org).filter(run=run, status=Invoice.Status.DRAFT),
                "recipient_kind",
                "recipient_name",
                "pk",
            )
        )
        for invoice in drafts:
            try:
                services.finalize(invoice)
            except DjangoValidationError as exc:
                raise _as_drf(exc) from exc
        if drafts:
            record(
                self.org,
                request.user,
                "update",
                run,
                {"Beitragslauf": [None, f"{run.label}: {len(drafts)} Rechnungen festgeschrieben"]},
            )
        return Response(self._detail(run, {"finalized": len(drafts)}))

    @action(detail=True, methods=["post"])
    def send(self, request, org_id: int, pk: int):
        run = self.get_object()
        invoices = (
            _invoice_qs(self.org)
            .filter(run=run, status=Invoice.Status.OPEN, sent_at__isnull=True)
            .exclude(recipient_email="")
        )
        sent = failed = 0
        for invoice in invoices:
            with transaction.atomic():
                if send_invoice(invoice):
                    sent += 1
                else:
                    failed += 1
        if sent:
            record(
                self.org,
                request.user,
                "update",
                run,
                {"Beitragslauf": [None, f"{run.label}: {sent} Rechnungen per E-Mail verschickt"]},
            )
        return Response(self._detail(run, {"sent": sent, "failed": failed}))

    @action(detail=True, methods=["post"], url_path="postversand")
    def post_done(self, request, org_id: int, pk: int):
        """Postversand der Rechnungen ohne E-Mail als erledigt vermerken oder zurücknehmen."""
        run = self.get_object()
        done = bool(request.data.get("done", True))
        before = run.post_done_at
        run.post_done_at = timezone.localdate() if done else None
        run.save(update_fields=["post_done_at"])
        record(
            self.org,
            request.user,
            "update",
            run,
            {"Postversand erledigt": [str(before or ""), str(run.post_done_at or "")]},
        )
        return Response(self._detail(run))

    @action(detail=True, methods=["get"])
    def pdf(self, request, org_id: int, pk: int):
        run = self.get_object()
        qs = _invoice_qs(self.org).filter(run=run).exclude(status=Invoice.Status.CANCELLED)
        which = request.query_params.get("nur", "")
        if which == "ohne_email":
            qs = qs.filter(recipient_email="")
        if which == "entwuerfe":
            qs = qs.filter(status=Invoice.Status.DRAFT)
        else:
            qs = qs.exclude(status=Invoice.Status.DRAFT) if which else qs
        invoices = list(ordered(qs, "recipient_kind", "recipient_name", "pk"))
        return pdf_response(invoices, f"Beitragslauf-{run.pk}.pdf", download=True)

    @transaction.atomic
    def destroy(self, request, org_id: int, pk: int):
        run = self.get_object()
        # Unter Laufsperre: Ein gleichzeitiges Festschreiben endet vor der Prüfung, sonst
        # löschte CASCADE festgeschriebene Rechnungen (Datenaudit 08.11. DR-01)
        services.lock_run(run)
        if run.invoices.exclude(status=Invoice.Status.DRAFT).exists():
            raise serializers.ValidationError(
                gettext(
                    "Der Lauf hat schon festgeschriebene Rechnungen. Diese bitte einzeln "
                    "stornieren."
                )
            )
        record(self.org, request.user, "delete", run, {"Beitragslauf": [run.label, None]})
        run.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
