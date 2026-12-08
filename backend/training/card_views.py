"""Zehner- und Punktekarten in der Verwaltung, nur im Verein (``/api/orgs/<id>/…``).

- ``punch-cards/``: Kartenarten, Karten (``?mitglied=``, ``?alle=1`` auch aufgebrauchte und
  abgelaufene), Übersicht und Auswahl; POST verkauft eine Karte
  (``type``, ``membership``, ``payment`` = invoice | cash | free, ``account`` bei bar)
- ``punch-cards/types/``: Kartenart anlegen; ``punch-cards/types/<id>/``: ändern, löschen
- ``punch-cards/<id>/``: Karte mit Verlauf
- ``punch-cards/<id>/stamps/``: von Hand stempeln (``date``, ``note``)
- ``punch-cards/stamps/<id>/cancel/``: Stempel zurücknehmen

Lesen mit ``training.view``, alles andere mit ``training.edit``; Verkauf per Rechnung braucht
zusätzlich ``billing.edit``, bar ``finance.edit``.
"""

from __future__ import annotations

from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework.exceptions import NotFound, ValidationError
from rest_framework.response import Response

from access.modules import module_on
from finance.models import Account, Category

from . import access, punchcards
from .card_models import CardType, PunchCard, Stamp
from .models import Kind, TrainingGroup
from .views import Base

LIST_LIMIT = 500


def _drf(exc: DjangoValidationError) -> ValidationError:
    if hasattr(exc, "message_dict"):
        return ValidationError(exc.message_dict)
    return ValidationError({"detail": " ".join(exc.messages)})


class CardBase(Base):
    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if self.scope.department_id is not None or not punchcards.enabled(self.scope.org):
            raise NotFound()

    def cards(self):
        return punchcards.with_used(
            PunchCard.objects.filter(organization=self.scope.org)
        ).select_related("card_type", "card_type__group", "membership__person", "invoice")

    def options(self) -> dict:
        org = self.scope.org
        perms = self.scope.permissions
        return {
            "groups": [
                {"id": g.pk, "name": g.name}
                for g in TrainingGroup.objects.filter(organization=org).order_by("name")
            ],
            "kinds": [{"value": k.value, "label": str(k.label)} for k in Kind],
            "categories": [
                {"id": c.pk, "name": c.name}
                for c in Category.objects.filter(
                    organization=org,
                    is_active=True,
                    kind__in=(Category.Kind.INCOME, Category.Kind.BOTH),
                ).order_by("name")
            ],
            "accounts": [
                {"id": a.pk, "name": a.name}
                for a in Account.objects.filter(organization=org, is_active=True).order_by("name")
            ],
            "can_edit": self.scope.can_edit,
            "can_invoice": "billing.edit" in perms and module_on(org, "billing"),
            "can_cash": "finance.edit" in perms,
        }


class CardListView(CardBase):
    def get(self, request, **kwargs):
        org = self.scope.org
        cards = self.cards()
        member = request.query_params.get("mitglied")
        if member and member.isdigit():
            cards = cards.filter(membership_id=int(member))
        rows = [punchcards.card_data(c) for c in cards[:LIST_LIMIT]]
        if request.query_params.get("alle") != "1":
            rows = [r for r in rows if r["state"] == "active"]
        types = punchcards.with_sold(CardType.objects.filter(organization=org))
        return Response(
            {
                "types": [punchcards.type_data(t) for t in types.select_related("group")],
                "cards": rows,
                "overview": punchcards.overview(org),
                **self.options(),
            }
        )

    @transaction.atomic
    def post(self, request, **kwargs):
        access.require_edit(self.scope)
        try:
            card = punchcards.sell(
                self.scope.org, request.user, request.data, self.scope.permissions
            )
        except DjangoValidationError as exc:
            raise _drf(exc) from exc
        card = self.cards().get(pk=card.pk)
        return Response(punchcards.card_data(card, stamps=True), status=201)


class TypeListView(CardBase):
    @transaction.atomic
    def post(self, request, **kwargs):
        access.require_edit(self.scope)
        card_type = punchcards.save_type(self.scope.org, request.user, request.data)
        return Response(punchcards.type_data(card_type), status=201)


class TypeDetailView(CardBase):
    def card_type(self, pk) -> CardType:
        return get_object_or_404(
            CardType.objects.select_for_update(of=("self",)).filter(organization=self.scope.org),
            pk=pk,
        )

    @transaction.atomic
    def patch(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        card_type = punchcards.save_type(
            self.scope.org, request.user, request.data, self.card_type(pk)
        )
        return Response(punchcards.type_data(card_type))

    @transaction.atomic
    def delete(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        punchcards.delete_type(self.card_type(pk), request.user)
        return Response(status=204)


class CardDetailView(CardBase):
    def get(self, request, pk, **kwargs):
        card = get_object_or_404(self.cards(), pk=pk)
        return Response(punchcards.card_data(card, stamps=True))


class StampView(CardBase):
    @transaction.atomic
    def post(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        locked = get_object_or_404(
            PunchCard.objects.select_for_update(of=("self",)).filter(organization=self.scope.org),
            pk=pk,
        )
        punchcards.stamp_by_hand(locked, request.user, request.data)
        card = self.cards().get(pk=locked.pk)
        return Response(punchcards.card_data(card, stamps=True), status=201)


class StampCancelView(CardBase):
    @transaction.atomic
    def post(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        stamp = get_object_or_404(
            Stamp.objects.select_for_update(of=("self",)).filter(organization=self.scope.org),
            pk=pk,
        )
        punchcards.cancel_stamp(stamp, request.user)
        card = self.cards().get(pk=stamp.card_id)
        return Response(punchcards.card_data(card, stamps=True))
