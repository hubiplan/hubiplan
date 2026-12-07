"""Verzehrkonto in der Verwaltung des Vereins (``/api/orgs/<Verein>/tabs/…``).

- ``tabs/``: Übersicht mit offenen Konten, Artikeln, Einstellungen und Auswahl
- ``tabs/members/?q=``: Mitglieder für die Strichliste suchen (mit offenem Betrag)
- ``tabs/entries/``: Striche (``?mitglied=``, ``?alle=1`` auch abgerechnete und
  zurückgenommene); POST trägt Striche ein (``membership``, ``lines``, ``day``, ``event``)
- ``tabs/entries/<id>/cancel/``: Strich zurücknehmen
- ``tabs/items/``, ``tabs/items/<id>/``: Artikel anlegen, ändern, löschen
- ``tabs/settings/``: Obergrenze und Einnahme-Kategorie
- ``tabs/settle/``: abrechnen (``until``, optional ``members``), braucht ``billing.edit``

Lesen mit ``tabs.view``, alles andere mit ``tabs.edit``.
"""

from __future__ import annotations

import datetime

from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from events.models import Event
from finance.models import Category, VatRate

from . import access, services
from .models import TabEntry, TabItem

LIST_LIMIT = 300


class Base(APIView):
    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        self.scope = access.scope_for(request.user, kwargs.get("org_id"))
        self.org = self.scope.org

    def finalize_response(self, request, response, *args, **kwargs):
        response = super().finalize_response(request, response, *args, **kwargs)
        response.setdefault("Cache-Control", "private, no-store")
        return response

    def entries(self):
        return TabEntry.objects.filter(organization=self.org).select_related(
            "membership__person", "event", "invoice"
        )


def _events(org) -> list[dict]:
    """Termine der letzten Woche und von morgen, für „an diesem Fest“."""
    today = services.today()
    rows = Event.objects.filter(
        organization=org,
        starts_at__date__gte=today - datetime.timedelta(days=7),
        starts_at__date__lte=today + datetime.timedelta(days=1),
    ).order_by("-starts_at")[:30]
    return [{"id": e.pk, "title": e.title, "starts_at": e.starts_at} for e in rows]


class OverviewView(Base):
    def get(self, request, **kwargs):
        org = self.org
        items = services.with_used(TabItem.objects.filter(organization=org)).order_by(
            "-active", "position", "name", "pk"
        )
        categories = Category.objects.filter(
            organization=org,
            is_active=True,
            kind__in=(Category.Kind.INCOME, Category.Kind.BOTH),
        ).order_by("name")
        return Response(
            {
                "items": [services.item_data(i) for i in items],
                "accounts": services.accounts(org),
                "summary": services.summary(org),
                "settings": services.settings_data(services.settings_for(org)),
                "events": _events(org),
                "categories": [{"id": c.pk, "name": c.name} for c in categories],
                "vat_rates": [
                    {"value": value, "label": str(label)} for value, label in VatRate.choices
                ],
                "can_edit": self.scope.can_edit,
                "can_settle": self.scope.can_invoice,
            }
        )


class MembersView(Base):
    def get(self, request, **kwargs):
        access.require_edit(self.scope)
        term = str(request.query_params.get("q") or "")
        return Response({"members": services.find_members(self.org, term)})


class EntriesView(Base):
    def get(self, request, **kwargs):
        rows = self.entries()
        member = request.query_params.get("mitglied")
        if member and member.isdigit():
            rows = rows.filter(membership_id=int(member))
        if request.query_params.get("alle") != "1":
            rows = rows.filter(cancelled_at__isnull=True, invoice__isnull=True)
        return Response({"entries": [services.entry_data(e) for e in rows[:LIST_LIMIT]]})

    @transaction.atomic
    def post(self, request, **kwargs):
        access.require_edit(self.scope)
        created = services.add(self.org, request.user, request.data)
        membership_id = created[0].membership_id
        rows = self.entries().filter(pk__in=[e.pk for e in created])
        return Response(
            {
                "entries": [services.entry_data(e) for e in rows],
                "balance": services.money(services.balance(self.org, membership_id)),
            },
            status=201,
        )


class CancelView(Base):
    @transaction.atomic
    def post(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        entry = get_object_or_404(
            TabEntry.objects.select_for_update(of=("self",)).filter(organization=self.org), pk=pk
        )
        services.cancel(entry, request.user)
        return Response(services.entry_data(self.entries().get(pk=entry.pk)))


class ItemsView(Base):
    @transaction.atomic
    def post(self, request, **kwargs):
        access.require_edit(self.scope)
        item = services.save_item(self.org, request.user, request.data)
        return Response(services.item_data(item), status=201)


class ItemView(Base):
    def item(self, pk) -> TabItem:
        return get_object_or_404(
            TabItem.objects.select_for_update(of=("self",)).filter(organization=self.org), pk=pk
        )

    @transaction.atomic
    def patch(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        item = services.save_item(self.org, request.user, request.data, self.item(pk))
        return Response(services.item_data(item))

    @transaction.atomic
    def delete(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        services.delete_item(self.item(pk), request.user)
        return Response(status=204)


class SettingsView(Base):
    @transaction.atomic
    def patch(self, request, **kwargs):
        access.require_edit(self.scope)
        cfg = services.save_settings(self.org, request.user, request.data)
        cfg = services.settings_for(self.org) if cfg.pk else cfg
        return Response(services.settings_data(cfg))


class SettleView(Base):
    @transaction.atomic
    def post(self, request, **kwargs):
        if not self.scope.can_invoice:
            raise PermissionDenied()
        invoices = services.settle(self.org, request.user, request.data)
        return Response(
            {
                "invoices": [
                    {"id": i.pk, "number": i.display_number, "total": services.money(i.total)}
                    for i in invoices
                ],
                "summary": services.summary(self.org),
            },
            status=201,
        )
