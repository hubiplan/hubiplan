"""Interessenten und Probetraining in der Verwaltung (``/api/orgs/<Verein>/prospects/…``).

- ``prospects/``: Liste (``?ansicht=offen|alle``), anlegen (mit Einwilligung)
- ``prospects/<id>/``: ansehen, ändern, löschen
- ``prospects/<id>/trials/``: Probetermin eintragen; ``…/trials/<n>/``: erledigt, entfernen
- ``prospects/<id>/invite/``: Link zum Online-Antrag per Mail

Rechte wie bei den Mitgliedsanträgen: lesen mit ``members.view``, ändern mit ``members.edit``.
"""

from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework.response import Response
from rest_framework.views import APIView

from audit.log import record

from . import prospects
from .models import Prospect
from .views import _Mixin


class _Base(_Mixin, APIView):
    def prospect(self, pk, *, lock=False) -> Prospect:
        qs = Prospect.objects.filter(organization=self.org).select_related("unit", "organization")
        if lock:
            qs = qs.select_for_update(of=("self",))
        return get_object_or_404(qs, pk=pk)

    def out(self, p: Prospect, status=200) -> Response:
        return Response(prospects.row(p), status=status)


class ProspectListView(_Base):
    def get(self, request, org_id: int):
        qs = Prospect.objects.filter(organization=self.org).select_related("unit")
        if request.query_params.get("ansicht") != "alle":
            qs = qs.filter(status__in=prospects.OPEN)
        return Response(
            {
                "results": [prospects.row(p) for p in qs[: prospects.LIST_LIMIT]],
                "consent_text": prospects.consent_text(self.org),
                "join_url": prospects.join_url(self.org),
                "purge_months": prospects.PURGE_MONTHS,
            }
        )

    @transaction.atomic
    def post(self, request, org_id: int):
        p = prospects.create(self.org, request.user, request.data)
        record(self.org, request.user, "create", p, {"Interessent": ["", "angelegt"]})
        return self.out(p, 201)


class ProspectDetailView(_Base):
    def get(self, request, org_id: int, pk: int):
        return self.out(self.prospect(pk))

    @transaction.atomic
    def patch(self, request, org_id: int, pk: int):
        return self.out(prospects.update(self.prospect(pk, lock=True), request.data))

    @transaction.atomic
    def delete(self, request, org_id: int, pk: int):
        p = self.prospect(pk, lock=True)
        record(self.org, request.user, "delete", p, {"Interessent": ["vorhanden", "gelöscht"]})
        p.delete()
        return Response(status=204)


class TrialsView(_Base):
    @transaction.atomic
    def post(self, request, org_id: int, pk: int):
        return self.out(prospects.add_trial(self.prospect(pk, lock=True), request.data), 201)


class TrialView(_Base):
    @transaction.atomic
    def patch(self, request, org_id: int, pk: int, index: int):
        done = request.data.get("done")
        p = prospects.set_trial(
            self.prospect(pk, lock=True), index, done=done if isinstance(done, bool) else None
        )
        return self.out(p)

    @transaction.atomic
    def delete(self, request, org_id: int, pk: int, index: int):
        return self.out(prospects.set_trial(self.prospect(pk, lock=True), index, remove=True))


class InviteView(_Base):
    @transaction.atomic
    def post(self, request, org_id: int, pk: int):
        p = prospects.invite(self.prospect(pk, lock=True), str(request.data.get("text") or ""))
        record(self.org, request.user, "update", p, {"Einladung zum Antrag": ["", "per Mail"]})
        return self.out(p)
