"""Mannschaften im Mitgliederbereich und in der App (``/api/portal/<Zugang>/teams/…``).

- ``teams/``: eigene Mannschaften der laufenden und kommenden Saison mit Kader und
  Trainingszeiten. Spieler sehen die Namen im Kader, keine Kontaktdaten.
- Trainer, Co-Trainer und Betreuer pflegen den Kader ihrer Mannschaft ohne Rollenrecht:
  ``teams/<id>/candidates/?q=``, ``teams/<id>/members/`` (POST),
  ``teams/<id>/members/<Platz>/`` (PATCH, DELETE).
- Spiele: ``teams/<id>/matches/`` (kommende, ``?vergangen=1`` gespielte; POST und
  ``…/matches/import/`` für Trainer), ``teams/matches/<Spiel>/`` (PATCH, DELETE für Trainer),
  ``teams/matches/<Spiel>/reply/`` (eigene Zu- oder Absage; Trainer auch für andere mit
  ``membership``), ``teams/matches/<Spiel>/squad/`` (PUT) und ``…/squad/publish/`` (POST).
- Verfügbarkeitsabfragen: ``teams/<id>/polls/`` (laufende; POST für Trainer),
  ``teams/polls/<Abfrage>/`` (PATCH, DELETE für Trainer), ``teams/polls/<Abfrage>/answers/``
  (eigene Antworten; Trainer auch für andere mit ``membership``), ``…/remind/`` und ``…/match/``
  (POST für Trainer). Offene Abfragen stehen außerdem je Mannschaft in ``teams/`` (``polls``).
- Spieler des Spiels: ``teams/matches/<Spiel>/vote/`` (POST ``player``, leer nimmt die Stimme
  zurück); Stand in ``vote`` jedes Spiels. Beendete Spiele mit laufender oder eben beendeter
  Abstimmung stehen in ``teams/`` je Mannschaft unter ``vote_matches``.

Erziehungsberechtigte sehen über den Zugang des Kindes dessen Mannschaften und Spiele und sagen
für das Kind zu oder ab; den Kader pflegen sie nie.
"""

from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext as _
from rest_framework.exceptions import NotFound, PermissionDenied, ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from access.leads import StaffAccess, holder, staff_access
from access.modules import module_on
from core.tenancy import scope_of, set_rls, user_view
from memberaccess.access import _portal_access

from . import access, feed, matches, polls, results, services, votes
from .models import AvailabilityPoll, Match, MatchReply, Team, TeamMember

MAX_TEXT = 200_000


def portal_access(user, access_id):
    with user_view(user.pk):
        found = _portal_access(user, access_id)
    set_rls(found.organization_id, user.pk, scope_id=scope_of(found.organization_id))
    if not module_on(found.organization, access.MODULE):
        raise NotFound()
    if found.membership_id is None:
        raise NotFound()
    if found.contact_person_id is not None and not found.contact_person.is_guardian:
        raise NotFound()
    if not found.membership.current_period():
        raise NotFound()
    return found


def _row_for_apps(row: dict, own: dict) -> dict:
    """Kaderzeile mit ``me``. Ausgelieferte Apps erwarten bei ``membership`` immer eine Zahl:
    0 bei Mitarbeitenden (sie haben keine Mitgliedschaft)."""
    me = bool(own["membership"] and row["membership"] == own["membership"]) or bool(
        own["employment"] and row["employment"] == own["employment"]
    )
    return {**row, "membership": row["membership"] or 0, "me": me}


def team_view(team: Team, access, *, guardian: bool = False) -> dict:
    staff = not guardian and services.is_staff(team, access)
    own = {
        "membership": access.membership_id,
        "employment": access.employment.pk if isinstance(access, StaffAccess) else None,
    }
    data = services.team_data(team)
    # Heimspielstätte ist eine Angabe der Verwaltung (Buchung), nicht für Kader und Apps
    data.pop("home_venue", None)
    data["members"] = [_row_for_apps(row, own) for row in services.member_rows(team, private=staff)]
    data["trainings"] = services.trainings(team)
    data["can_manage"] = staff
    data["roles"] = (
        [{"value": v, "label": str(label)} for v, label in TeamMember.Role.choices] if staff else []
    )
    return data


def my_teams(found, *, guardian: bool = False) -> list[dict]:
    """Mannschaften des Zugangs (leer ohne Modul)."""
    if not module_on(found.organization, access.MODULE):
        return []
    return [
        {
            **team_view(t, found, guardian=guardian),
            "next_matches": [
                matches.match_data(m, staff=False, membership_id=found.membership_id)
                for m in matches.matches_of(t, upcoming=True)[:3]
            ],
            "vote_matches": [
                matches.match_data(m, staff=False, membership_id=found.membership_id)
                for m in votes.recent_matches(t)
            ],
            "polls": [
                polls.poll_data(p, staff=False, membership_id=found.membership_id)
                for p in polls.polls_of(t)[:5]
                if polls.is_open(p)
            ],
        }
        for t in services.teams_led(found)
    ]


class Base(APIView):
    """Mitglieder über ihren Zugang (``access_id``), Mitarbeitende als Trainer oder Betreuer
    über ihre Beschäftigung (``employment_id``, ``access/leads.py``)."""

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if "employment_id" in kwargs:
            self.access = staff_access(request.user, kwargs["employment_id"], access.MODULE)
        else:
            self.access = portal_access(request.user, kwargs["access_id"])
        self.org = self.access.organization
        self.membership = self.access.membership
        self.guardian = self.access.contact_person_id is not None

    def finalize_response(self, request, response, *args, **kwargs):
        response = super().finalize_response(request, response, *args, **kwargs)
        response.setdefault("Cache-Control", "private, no-store")
        return response

    def own_membership(self) -> int:
        """Eigene Antworten und Stimmen gibt nur ab, wer als Mitglied im Kader steht."""
        if self.access.membership_id is None:
            raise PermissionDenied()
        return self.access.membership_id

    def managed(self, pk) -> Team:
        team = services.teams_led(self.access).filter(pk=pk).first()
        if team is None:
            raise NotFound()
        if self.guardian or not services.is_staff(team, self.access):
            raise PermissionDenied()
        return team

    def own(self, pk) -> Team:
        team = services.teams_led(self.access).filter(pk=pk).first()
        if team is None:
            raise NotFound()
        return team

    def match(self, pk) -> Match:
        """Spiel einer Mannschaft, in deren Kader das Mitglied steht (auch vergangene Saison)."""
        found = (
            Match.objects.select_related("event", "team")
            .prefetch_related("replies", "squad")
            .filter(pk=pk, team__in=services.teams_led(self.access, current_only=False))
            .first()
        )
        if found is None:
            raise NotFound()
        return found

    def staff(self, match: Match) -> bool:
        return self.leads(match.team)

    def leads(self, team: Team) -> bool:
        """Trainer, Co-Trainer oder Betreuer dieser Mannschaft, solange ihre Saison läuft oder
        noch kommt: Wer es in einer vergangenen Saison war, liest dort weiter, ändert aber
        nichts mehr (Sicherheitsprüfung 15.12.2026, N-2)."""
        return (
            not self.guardian
            and team.season_end >= services.today()
            and services.is_staff(team, self.access)
        )

    def poll(self, pk) -> AvailabilityPoll:
        """Abfrage einer Mannschaft, in deren Kader das Mitglied steht."""
        found = (
            AvailabilityPoll.objects.select_related("team")
            .prefetch_related("options__answers")
            .filter(pk=pk, team__in=services.teams_led(self.access, current_only=False))
            .first()
        )
        if found is None:
            raise NotFound()
        return found

    def poll_staff(self, poll: AvailabilityPoll) -> bool:
        return self.leads(poll.team)

    def poll_out(self, poll: AvailabilityPoll) -> dict:
        found = self.poll(poll.pk)
        staff = self.poll_staff(found)
        data = polls.poll_data(found, staff=staff, membership_id=self.access.membership_id)
        data["can_manage"] = staff
        return data

    def match_out(self, match: Match) -> dict:
        found = self.match(match.pk)
        data = matches.match_data(
            found, staff=self.staff(found), membership_id=self.access.membership_id
        )
        data["can_manage"] = self.staff(found)
        return data


class TeamsView(Base):
    def get(self, request, **kwargs):
        return Response(
            {
                "teams": my_teams(self.access, guardian=self.guardian),
                "guardian": self.guardian,
                **matches.choices(),
            }
        )


class CandidatesView(Base):
    def get(self, request, pk, **kwargs):
        team = self.managed(pk)
        term = str(request.query_params.get("q") or "")
        return Response(
            {
                "members": services.find_members(self.org, team, term),
                "staff": services.find_staff(self.org, team, term),
            }
        )


class MembersView(Base):
    @transaction.atomic
    def post(self, request, pk, **kwargs):
        team = self.managed(pk)
        services.add_member(team, request.user, request.data)
        return Response(team_view(team, self.access), status=201)


class MemberView(Base):
    def row(self, team, member) -> TeamMember:
        return get_object_or_404(
            TeamMember.objects.select_related("membership__person", "employment"),
            team=team,
            pk=member,
        )

    @transaction.atomic
    def patch(self, request, pk, member, **kwargs):
        team = self.managed(pk)
        services.update_member(self.row(team, member), request.user, request.data)
        return Response(team_view(team, self.access))

    @transaction.atomic
    def delete(self, request, pk, member, **kwargs):
        team = self.managed(pk)
        row = self.row(team, member)
        if TeamMember.objects.filter(holder(self.access), pk=row.pk).exists():
            # Sich selbst austragen könnte die Mannschaft ohne Trainer lassen
            raise PermissionDenied()
        services.remove_member(row, request.user)
        return Response(team_view(team, self.access))


class MatchListView(Base):
    def get(self, request, pk, **kwargs):
        team = self.own(pk)
        past = request.query_params.get("vergangen") == "1"
        rows = matches.matches_of(team, upcoming=not past)
        if past:
            rows = rows.reverse()
        staff = not self.guardian and services.is_staff(team, self.access)
        return Response(
            {
                "matches": [
                    matches.match_data(m, staff=staff, membership_id=self.access.membership_id)
                    for m in rows[:100]
                ],
                "can_manage": staff,
                **matches.choices(),
            }
        )

    def post(self, request, pk, **kwargs):
        team = self.managed(pk)
        match = matches.create_match(team, request.user, request.data)
        return Response(self.match_out(match), status=201)


class MatchImportView(Base):
    def post(self, request, pk, **kwargs):
        team = self.managed(pk)
        text = str(request.data.get("text") or "")
        if len(text) > MAX_TEXT:
            raise ValidationError({"file": _("Die Tabelle ist zu groß.")})
        created = matches.import_matches(team, request.user, text)
        return Response({"created": len(created)}, status=201)


class FeedSyncView(Base):
    def post(self, request, pk, **kwargs):
        return Response(feed.sync_now(self.managed(pk)))


class MatchDetailView(Base):
    def get(self, request, match, **kwargs):
        return Response(self.match_out(self.match(match)))

    def patch(self, request, match, **kwargs):
        found = self.match(match)
        if not self.staff(found):
            raise PermissionDenied()
        matches.update_match(found, request.user, request.data)
        return Response(self.match_out(found))

    def delete(self, request, match, **kwargs):
        found = self.match(match)
        if not self.staff(found):
            raise PermissionDenied()
        matches.delete_match(found, request.user)
        return Response(status=204)


class MatchReplyView(Base):
    def post(self, request, match, **kwargs):
        found = self.match(match)
        target = request.data.get("membership")
        if target not in (None, "") and str(target) != str(self.access.membership_id):
            # Trainer tragen Antworten für andere ein (etwa nach einem Anruf)
            if not self.staff(found):
                raise PermissionDenied()
            try:
                membership_id = int(target)
            except (TypeError, ValueError):
                raise ValidationError({"membership": _("Bitte ein Mitglied wählen.")}) from None
            by = MatchReply.By.STAFF
        else:
            membership_id = self.own_membership()
            by = MatchReply.By.GUARDIAN if self.guardian else MatchReply.By.SELF
        matches.set_reply(found, membership_id, request.data, by=by)
        return Response(self.match_out(found))


class MatchSquadView(Base):
    def put(self, request, match, **kwargs):
        found = self.match(match)
        if not self.staff(found):
            raise PermissionDenied()
        matches.set_squad(found, request.user, request.data.get("squad"))
        return Response(self.match_out(found))


class MatchPublishView(Base):
    def post(self, request, match, **kwargs):
        found = self.match(match)
        if not self.staff(found):
            raise PermissionDenied()
        matches.publish_squad(found, request.user)
        return Response(self.match_out(found))


class MatchResultView(Base):
    def put(self, request, match, **kwargs):
        found = self.match(match)
        if not self.staff(found):
            raise PermissionDenied()
        results.set_result(found, request.user, request.data)
        return Response(self.match_out(found))


class MatchVoteView(Base):
    """Spieler des Spiels wählen (eigene Stimme; Eltern für ihr Kind)."""

    def post(self, request, match, **kwargs):
        found = self.match(match)
        votes.cast(found, self.own_membership(), request.data.get("player"))
        return Response(self.match_out(found))


class StatsView(Base):
    def get(self, request, pk, **kwargs):
        return Response(results.stats(self.own(pk)))


class PollListView(Base):
    def get(self, request, pk, **kwargs):
        team = self.own(pk)
        staff = not self.guardian and services.is_staff(team, self.access)
        rows = polls.polls_of(team, current=not (staff and request.query_params.get("alle") == "1"))
        return Response(
            {
                "polls": [
                    polls.poll_data(p, staff=staff, membership_id=self.access.membership_id)
                    for p in rows[:50]
                ],
                "can_manage": staff,
                **polls.choices(),
            }
        )

    def post(self, request, pk, **kwargs):
        team = self.managed(pk)
        poll = polls.create_poll(team, request.user, request.data)
        return Response(self.poll_out(poll), status=201)


class PollDetailView(Base):
    def get(self, request, poll, **kwargs):
        return Response(self.poll_out(self.poll(poll)))

    def patch(self, request, poll, **kwargs):
        found = self.poll(poll)
        if not self.poll_staff(found):
            raise PermissionDenied()
        polls.update_poll(found, request.user, request.data)
        return Response(self.poll_out(found))

    def delete(self, request, poll, **kwargs):
        found = self.poll(poll)
        if not self.poll_staff(found):
            raise PermissionDenied()
        polls.delete_poll(found, request.user)
        return Response(status=204)


class PollAnswersView(Base):
    def post(self, request, poll, **kwargs):
        found = self.poll(poll)
        target = request.data.get("membership")
        if target not in (None, "") and str(target) != str(self.access.membership_id):
            if not self.poll_staff(found):
                raise PermissionDenied()
            try:
                membership_id = int(target)
            except (TypeError, ValueError):
                raise ValidationError({"membership": _("Bitte ein Mitglied wählen.")}) from None
            by = MatchReply.By.STAFF
        else:
            membership_id = self.own_membership()
            by = MatchReply.By.GUARDIAN if self.guardian else MatchReply.By.SELF
        polls.set_answers(found, membership_id, request.data.get("answers"), by=by)
        return Response(self.poll_out(found))


class PollRemindView(Base):
    def post(self, request, poll, **kwargs):
        found = self.poll(poll)
        if not self.poll_staff(found):
            raise PermissionDenied()
        polls.remind(found, request.user)
        return Response(self.poll_out(found))


class PollMatchView(Base):
    def post(self, request, poll, **kwargs):
        found = self.poll(poll)
        if not self.poll_staff(found):
            raise PermissionDenied()
        match = polls.create_match(found, request.user, request.data)
        return Response(self.match_out(match), status=201)
