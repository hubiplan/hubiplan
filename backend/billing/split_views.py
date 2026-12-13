"""Kosten aufteilen (``/api/orgs/<Verein>/billing/split/``, docs/kostenaufteilung.md).

- GET: Auswahl (Einnahme-Kategorien, Veranstaltungen, Zahlungsziel)
- POST mit ``preview: true``: Vorschau der Beträge je Person, legt nichts an
- POST: legt je Person eine festgeschriebene Rechnung an; ``send: true`` verschickt sie gleich
  per Mail (wer keine Mailadresse hat, bekommt sie wie gewohnt auf Papier)

Nur im Verein, Lesen mit ``billing.view``, Anlegen mit ``billing.edit``.
"""

from __future__ import annotations

from django.db import transaction
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from core import idempotency
from finance.models import Category, Project
from organizations.models import Organization

from . import services, split
from .sending import send_invoice
from .views import BillingMixin


class CostSplitView(BillingMixin, APIView):
    allowed_org_types = (Organization.Type.CLUB,)

    def get(self, request, org_id: int):
        return Response(
            {
                "categories": [
                    {"id": c.pk, "name": c.name}
                    for c in Category.objects.filter(organization=self.org).order_by("name")
                    if c.allows("income")
                ],
                "projects": [
                    {"id": p.pk, "name": p.name}
                    for p in Project.objects.filter(organization=self.org).order_by("-pk")[:100]
                ],
                "due_days": services.settings_for(self.org).due_days,
                "max_people": split.MAX_PEOPLE,
            }
        )

    def post(self, request, org_id: int):
        plan = split.plan(self.org, request.data)
        if request.data.get("preview"):
            return Response(split.preview(plan))
        # Doppelt gesendete Anfrage (Doppelklick, Verbindungsabbruch): nur einmal anlegen
        with transaction.atomic():
            key = idempotency.claim(request, f"billing.split.{self.org.pk}")
            if key.done:
                return Response(key.result, status=status.HTTP_201_CREATED)
            invoices = split.create(self.org, plan, request.user)
            created = [
                {"id": i.pk, "number": i.display_number, "membership": i.membership_id}
                for i in invoices
            ]
            key.remember({**split.preview(plan), "invoices": created, "sent": 0})
        sent = 0
        if request.data.get("send"):
            for invoice in invoices:
                if not invoice.recipient_email:
                    continue
                with transaction.atomic():
                    sent += int(send_invoice(invoice))
        return Response(
            {
                **split.preview(plan),
                "invoices": created,
                "sent": sent,
            },
            status=status.HTTP_201_CREATED,
        )
