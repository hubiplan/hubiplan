"""Mannschaften in der Verwaltung des Vereins (``/api/orgs/<Verein>/teams/…``).

- ``teams/``: Mannschaften einer Saison (``?saison=<Beginn>``) mit Saisons, Abteilungen und
  Trainingsgruppen zur Auswahl; POST legt eine Mannschaft an
- ``teams/<id>/``: Mannschaft mit Kader und Trainingszeiten; PATCH, DELETE
- ``teams/<id>/candidates/?q=``: Mitglieder für den Kader suchen
- ``teams/<id>/members/``: POST nimmt ins Kader auf; ``…/members/<Platz>/`` PATCH, DELETE
- ``teams/next-season/``: Mannschaften für die nächste Saison anlegen (Saisonwechsel)

Lesen mit ``teams.view``, alles andere mit ``teams.edit``.
"""

from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework.response import Response
from rest_framework.views import APIView

from organizations.models import Department
from qualifications.models import QualificationType
from training.models import TrainingGroup

from . import access, home_games, services
from .models import Team, TeamMember


class Base(APIView):
    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        self.scope = access.scope_for(request.user, kwargs.get("org_id"))
        self.org = self.scope.org

    def finalize_response(self, request, response, *args, **kwargs):
        response = super().finalize_response(request, response, *args, **kwargs)
        response.setdefault("Cache-Control", "private, no-store")
        return response

    def team(self, pk) -> Team:
        return get_object_or_404(Team, organization=self.org, pk=pk)


class TeamListView(Base):
    def get(self, request, **kwargs):
        season = services.current_season(self.org)
        wanted = str(request.query_params.get("saison") or "")
        rows = Team.objects.filter(organization=self.org)
        if wanted:
            rows = rows.filter(season_start=services.parse_day(wanted, "saison"))
        elif season:
            rows = rows.filter(season_start=season[0], season_end=season[1])
        groups = (
            TrainingGroup.objects.filter(organization=self.org).order_by(
                "-season_end", "weekday", "starts_at", "name"
            )
            if self.scope.training_on
            else TrainingGroup.objects.none()
        )
        return Response(
            {
                "teams": [services.team_data(t) for t in rows.order_by("position", "name", "pk")],
                "seasons": services.seasons(self.org),
                "season": {"start": season[0], "end": season[1]} if season else None,
                "departments": [
                    {"id": d.pk, "name": d.name}
                    for d in Department.objects.filter(organization=self.org).order_by("name")
                ],
                "training_groups": [
                    {**services._group_row(g), "season_end": g.season_end} for g in groups[:200]
                ],
                "genders": [{"value": v, "label": str(label)} for v, label in Team.Gender.choices],
                "roles": [
                    {"value": v, "label": str(label)} for v, label in TeamMember.Role.choices
                ],
                "pass_kinds": [
                    {"id": q.pk, "name": q.name}
                    for q in QualificationType.objects.filter(
                        organization=self.org, is_archived=False
                    ).order_by("sort_order", "name")
                ],
                "feed_portals": [
                    {"value": v, "label": str(label)} for v, label in Team.Portal.choices
                ],
                "score_modes": [
                    {"value": v, "label": str(label)} for v, label in Team.ScoreMode.choices
                ],
                "venues": home_games.venue_choices(self.org),
                "can_edit": self.scope.can_edit,
                "training_on": self.scope.training_on,
                "bookings_on": home_games.available(self.org),
            }
        )

    def post(self, request, **kwargs):
        access.require_edit(self.scope)
        team = services.create_team(self.org, request.user, request.data)
        return Response(services.team_data(team, detail=True), status=201)


class TeamDetailView(Base):
    def get(self, request, pk, **kwargs):
        return Response(services.team_data(self.team(pk), detail=True))

    def patch(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        team = services.update_team(self.team(pk), request.user, request.data)
        return Response(services.team_data(team, detail=True))

    def delete(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        services.delete_team(self.team(pk), request.user)
        return Response(status=204)


class CandidatesView(Base):
    def get(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        term = str(request.query_params.get("q") or "")
        team = self.team(pk)
        return Response(
            {
                "members": services.find_members(self.org, team, term),
                "staff": services.find_staff(self.org, team, term),
            }
        )


class MembersView(Base):
    @transaction.atomic
    def post(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        team = self.team(pk)
        services.add_member(team, request.user, request.data)
        return Response(services.team_data(team, detail=True), status=201)


class MemberView(Base):
    def row(self, pk, member) -> TeamMember:
        return get_object_or_404(
            TeamMember.objects.select_related("membership__person", "employment", "team"),
            organization=self.org,
            team_id=pk,
            pk=member,
        )

    @transaction.atomic
    def patch(self, request, pk, member, **kwargs):
        access.require_edit(self.scope)
        row = self.row(pk, member)
        services.update_member(row, request.user, request.data)
        return Response(services.team_data(row.team, detail=True))

    @transaction.atomic
    def delete(self, request, pk, member, **kwargs):
        access.require_edit(self.scope)
        row = self.row(pk, member)
        team = row.team
        services.remove_member(row, request.user)
        return Response(services.team_data(team, detail=True))


class NextSeasonView(Base):
    def post(self, request, **kwargs):
        access.require_edit(self.scope)
        created = services.next_season(self.org, request.user, request.data)
        return Response({"teams": [services.team_data(t) for t in created]}, status=201)
