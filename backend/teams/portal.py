"""Mannschaften im Mitgliederbereich und in der App (``/api/portal/<Zugang>/teams/…``).

- ``teams/``: eigene Mannschaften der laufenden und kommenden Saison mit Kader und
  Trainingszeiten. Spieler sehen die Namen im Kader, keine Kontaktdaten.
- Trainer, Co-Trainer und Betreuer pflegen den Kader ihrer Mannschaft ohne Rollenrecht:
  ``teams/<id>/candidates/?q=``, ``teams/<id>/members/`` (POST),
  ``teams/<id>/members/<Platz>/`` (PATCH, DELETE).
"""

from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework.exceptions import NotFound, PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from core.tenancy import scope_of, set_rls, user_view
from memberaccess.access import _portal_access

from . import access, services
from .models import Team, TeamMember


def portal_access(user, access_id):
    with user_view(user.pk):
        found = _portal_access(user, access_id)
    set_rls(found.organization_id, user.pk, scope_id=scope_of(found.organization_id))
    if access.MODULE not in (found.organization.enabled_modules or []):
        raise NotFound()
    if found.membership_id is None or found.contact_person_id is not None:
        raise NotFound()
    if not found.membership.current_period():
        raise NotFound()
    return found


def team_view(team: Team, membership_id) -> dict:
    staff = services.is_staff(team, membership_id)
    data = services.team_data(team)
    data["members"] = [
        {**row, "me": row["membership"] == membership_id}
        for row in services.member_rows(team, private=staff)
    ]
    data["trainings"] = services.trainings(team)
    data["can_manage"] = staff
    data["roles"] = (
        [{"value": v, "label": str(label)} for v, label in TeamMember.Role.choices] if staff else []
    )
    return data


def my_teams(membership) -> list[dict]:
    """Mannschaften des Mitglieds (leer ohne Modul)."""
    if access.MODULE not in (membership.organization.enabled_modules or []):
        return []
    return [team_view(t, membership.pk) for t in services.teams_of([membership.pk])]


class Base(APIView):
    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        self.access = portal_access(request.user, kwargs["access_id"])
        self.org = self.access.organization
        self.membership = self.access.membership

    def finalize_response(self, request, response, *args, **kwargs):
        response = super().finalize_response(request, response, *args, **kwargs)
        response.setdefault("Cache-Control", "private, no-store")
        return response

    def managed(self, pk) -> Team:
        team = services.teams_of([self.membership.pk]).filter(pk=pk).first()
        if team is None:
            raise NotFound()
        if not services.is_staff(team, self.membership.pk):
            raise PermissionDenied()
        return team


class TeamsView(Base):
    def get(self, request, **kwargs):
        return Response({"teams": my_teams(self.membership)})


class CandidatesView(Base):
    def get(self, request, pk, **kwargs):
        team = self.managed(pk)
        term = str(request.query_params.get("q") or "")
        return Response({"members": services.find_members(self.org, team, term)})


class MembersView(Base):
    @transaction.atomic
    def post(self, request, pk, **kwargs):
        team = self.managed(pk)
        services.add_member(team, request.user, request.data)
        return Response(team_view(team, self.membership.pk), status=201)


class MemberView(Base):
    def row(self, team, member) -> TeamMember:
        return get_object_or_404(
            TeamMember.objects.select_related("membership__person"), team=team, pk=member
        )

    @transaction.atomic
    def patch(self, request, pk, member, **kwargs):
        team = self.managed(pk)
        services.update_member(self.row(team, member), request.user, request.data)
        return Response(team_view(team, self.membership.pk))

    @transaction.atomic
    def delete(self, request, pk, member, **kwargs):
        team = self.managed(pk)
        row = self.row(team, member)
        if row.membership_id == self.membership.pk:
            # Sich selbst austragen könnte die Mannschaft ohne Trainer lassen
            raise PermissionDenied()
        services.remove_member(row, request.user)
        return Response(team_view(team, self.membership.pk))
