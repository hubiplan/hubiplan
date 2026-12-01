"""Mahnstufen und Mahnungen."""

from __future__ import annotations

from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from django.http import HttpResponse
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers, status, viewsets
from rest_framework.exceptions import NotFound
from rest_framework.response import Response
from rest_framework.views import APIView

from audit.log import diff, record, snapshot
from members.personsearch import ordered

from . import pdf, services
from .archive import archived_dunning
from .models import (
    Dunning,
    DunningLevel,
)
from .sending import (
    _as_drf,
    merge_pdf_parts,
    send_dunning,
)
from .serializers import (
    DunningLevelSerializer,
    InvoiceListSerializer,
)
from .views import (
    BillingMixin,
)


class DunningLevelViewSet(BillingMixin, viewsets.ModelViewSet):
    serializer_class = DunningLevelSerializer
    pagination_class = None

    def get_queryset(self):
        return DunningLevel.objects.filter(organization=self.org).order_by("level")

    def _check_level(self, serializer):
        level = serializer.validated_data.get("level")
        qs = self.get_queryset().filter(level=level)
        if serializer.instance is not None:
            qs = qs.exclude(pk=serializer.instance.pk)
        if level is not None and qs.exists():
            raise serializers.ValidationError({"level": gettext("Diese Stufe gibt es schon.")})

    @transaction.atomic
    def perform_create(self, serializer):
        self._check_level(serializer)
        obj = serializer.save(organization=self.org)
        record(self.org, self.request.user, "create", obj, diff({}, snapshot(obj)))

    @transaction.atomic
    def perform_update(self, serializer):
        self._check_level(serializer)
        before = snapshot(serializer.instance)
        obj = serializer.save()
        record(self.org, self.request.user, "update", obj, diff(before, snapshot(obj)))

    @transaction.atomic
    def perform_destroy(self, instance):
        record(self.org, self.request.user, "delete", instance, diff(snapshot(instance), {}))
        instance.delete()


class DunningsView(BillingMixin, APIView):
    """GET: fällige Mahnungen (Vorschläge). POST {invoices: [ids], send: bool}: mahnen."""

    def _proposals(self):
        return services.dunning_proposals(self.org)

    def get(self, request, org_id: int):
        levels = DunningLevelSerializer(
            DunningLevel.objects.filter(organization=self.org).order_by("level"), many=True
        ).data
        today = timezone.localdate()
        return Response(
            {
                "levels": levels,
                "proposals": [
                    {
                        **InvoiceListSerializer(invoice).data,
                        "days_overdue": (today - invoice.due_date).days,
                        "next_level": lv.level,
                        "next_level_name": lv.name,
                        "fee": f"{lv.fee:.2f}",
                    }
                    for invoice, lv in self._proposals()
                ],
            }
        )

    def post(self, request, org_id: int):
        ids = {int(i) for i in request.data.get("invoices", []) if str(i).isdigit()}
        send = bool(request.data.get("send", True))
        proposals = [(i, lv) for i, lv in self._proposals() if i.pk in ids]
        if not proposals:
            raise serializers.ValidationError(
                gettext("Bitte mindestens eine fällige Rechnung auswählen.")
            )
        created: list[Dunning] = []
        sent = 0
        for invoice, level in proposals:
            with transaction.atomic():
                try:
                    dunning = services.dun(invoice, level, request.user)
                except DjangoValidationError as exc:
                    raise _as_drf(exc) from exc
                record(
                    self.org,
                    request.user,
                    "create",
                    dunning,
                    {"Mahnung": [None, f"{level.name} zu {invoice.display_number}"]},
                )
                created.append(dunning)
            if send and send_dunning(dunning):
                sent += 1
        unsent = [d.pk for d in created if d.sent_at is None]
        return Response(
            {"created": len(created), "sent": sent, "unsent": unsent},
            status=status.HTTP_201_CREATED,
        )


class DunningPdfView(BillingMixin, APIView):
    """Mahnschreiben als PDF: /dunnings/pdf/?ids=1,2,3"""

    def get(self, request, org_id: int):
        ids = [int(i) for i in request.query_params.get("ids", "").split(",") if i.isdigit()]
        dunnings = list(
            ordered(
                Dunning.objects.filter(organization=self.org, pk__in=ids).select_related(
                    "invoice__organization", "invoice__membership", "invoice__club"
                ),
                "invoice__recipient_name",
                "pk",
            )
        )
        if not dunnings:
            raise NotFound(gettext("Keine Mahnungen gefunden."))
        parts = [archived_dunning(d) for d in dunnings]
        name = pdf.dunning_filename(dunnings[0]) if len(dunnings) == 1 else "Mahnungen.pdf"
        response = HttpResponse(merge_pdf_parts(parts), content_type="application/pdf")
        disposition = "attachment" if request.query_params.get("download") == "1" else "inline"
        response["Content-Disposition"] = f'{disposition}; filename="{name}"'
        response["Cache-Control"] = "private, no-store"
        return response
