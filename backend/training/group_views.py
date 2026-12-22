"""Trainingsgruppen und Übungsleiterstunden in der Verwaltung (Verein und Untereinheit).

- ``training/groups/``: Gruppen (``?alle=1`` auch abgelaufene Saisons), anlegen
- ``training/groups/<id>/``: ansehen (mit Mitgliedern), ändern, löschen (Trainings bleiben)
- ``training/groups/<id>/members/``: aufnehmen, Rolle ändern, austragen (``role`` leer)
- ``training/groups/<id>/sessions/``: wöchentliche Trainings erzeugen (``from``, ``to``)
- ``training/leader-hours/``: Übungsleiterstunden (``?von=``, ``?bis=``)
"""

from __future__ import annotations

import datetime

from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework.response import Response

from access import leads
from audit.log import diff, record, snapshot

from . import access, groups, services
from .models import TrainingGroup
from .views import Base, period


class GroupBase(Base):
    def groups(self):
        return TrainingGroup.objects.filter(
            organization=self.scope.org, department_id=self.scope.department_id
        )

    def group(self, pk, *, lock=False) -> TrainingGroup:
        qs = self.groups().select_related("department", "organization")
        if lock:
            qs = qs.select_for_update(of=("self",))
        return get_object_or_404(qs, pk=pk)

    def detail(self, group: TrainingGroup) -> dict:
        data = groups.group_data(group, detail=True)
        data["can_edit"] = self.scope.can_edit
        if self.scope.can_edit:
            data["candidates"] = groups.candidate_rows(group)
            data["staff_candidates"] = leads.choices(self.scope.org)
        return data


class GroupListView(GroupBase):
    def get(self, request, **kwargs):
        rows = self.groups()
        if request.query_params.get("alle") != "1":
            rows = rows.filter(season_end__gte=services.today() - datetime.timedelta(days=30))
        return Response(
            {
                "groups": [groups.group_data(g) for g in rows[: services.LIST_LIMIT]],
                "can_edit": self.scope.can_edit,
            }
        )

    @transaction.atomic
    def post(self, request, **kwargs):
        access.require_edit(self.scope)
        group = groups.create_group(self.scope.org, self.department(), request.user, request.data)
        return Response(self.detail(group), status=201)


class GroupDetailView(GroupBase):
    def get(self, request, pk, **kwargs):
        return Response(self.detail(self.group(pk)))

    @transaction.atomic
    def patch(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        group = groups.update_group(self.group(pk, lock=True), request.user, request.data)
        return Response(self.detail(group))

    @transaction.atomic
    def delete(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        group = self.group(pk, lock=True)
        record(self.scope.org, request.user, "delete", group, diff(snapshot(group), {}))
        group.delete()
        return Response(status=204)


class GroupMembersView(GroupBase):
    @transaction.atomic
    def post(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        group = self.group(pk, lock=True)
        role = str(request.data.get("role") or "")
        if request.data.get("employment"):
            groups.set_staff(group, request.data["employment"], role, request.user)
        else:
            groups.set_member(group, request.data.get("membership"), role, request.user)
        return Response(self.detail(group))


class GroupSessionsView(GroupBase):
    @transaction.atomic
    def post(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        group = self.group(pk, lock=True)
        start = services._clean_date(request.data.get("from"), "from")
        end = services._clean_date(request.data.get("to"), "to")
        created = groups.generate(group, request.user, start, end)
        data = self.detail(group)
        data["created"] = created
        return Response(data)


class LeaderHoursView(Base):
    def get(self, request, **kwargs):
        start, end = period(request, back_months=12, ahead_days=0)
        return Response(groups.leader_hours(self.scope.org, self.scope.department_id, start, end))
