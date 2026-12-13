"""Verfügbarkeitsabfragen in der Verwaltung des Vereins (``/api/orgs/<Verein>/teams/…``).

- ``<Mannschaft>/polls/``: Abfragen der Mannschaft (``?alle=1`` auch abgeschlossene); POST legt
  eine an und schickt sie an den Kader (``notify: false`` ohne Nachricht)
- ``polls/<Abfrage>/``: Abfrage mit allen Antworten; PATCH (auch ``closed``), DELETE
- ``polls/<Abfrage>/answers/``: POST trägt Antworten für eine Kaderperson ein
- ``polls/<Abfrage>/remind/``: POST erinnert alle Spieler ohne Antwort
- ``polls/<Abfrage>/match/``: POST legt zum gewählten Termin (``option``) ein Spiel an

Lesen mit ``teams.view``, alles andere mit ``teams.edit``.
"""

from __future__ import annotations

from django.shortcuts import get_object_or_404
from django.utils.translation import gettext as _
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response

from . import access, matches, polls
from .match_views import match_of
from .models import AvailabilityPoll, MatchReply
from .views import Base


def poll_of(org, pk) -> AvailabilityPoll:
    return get_object_or_404(
        AvailabilityPoll.objects.select_related("team").prefetch_related("options__answers"),
        organization=org,
        pk=pk,
    )


def membership_id(data) -> int:
    try:
        return int(data.get("membership"))
    except (TypeError, ValueError):
        raise ValidationError({"membership": _("Bitte ein Mitglied wählen.")}) from None


class PollListView(Base):
    def get(self, request, pk, **kwargs):
        team = self.team(pk)
        rows = polls.polls_of(team, current=request.query_params.get("alle") != "1")
        return Response(
            {
                "polls": [polls.poll_data(p, staff=True) for p in rows[:100]],
                **polls.choices(),
                "can_edit": self.scope.can_edit,
            }
        )

    def post(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        poll = polls.create_poll(self.team(pk), request.user, request.data)
        return Response(polls.poll_data(poll_of(self.org, poll.pk), staff=True), status=201)


class PollDetailView(Base):
    def get(self, request, poll, **kwargs):
        return Response(polls.poll_data(poll_of(self.org, poll), staff=True))

    def patch(self, request, poll, **kwargs):
        access.require_edit(self.scope)
        polls.update_poll(poll_of(self.org, poll), request.user, request.data)
        return Response(polls.poll_data(poll_of(self.org, poll), staff=True))

    def delete(self, request, poll, **kwargs):
        access.require_edit(self.scope)
        polls.delete_poll(poll_of(self.org, poll), request.user)
        return Response(status=204)


class PollAnswersView(Base):
    def post(self, request, poll, **kwargs):
        access.require_edit(self.scope)
        found = poll_of(self.org, poll)
        polls.set_answers(
            found, membership_id(request.data), request.data.get("answers"), by=MatchReply.By.STAFF
        )
        return Response(polls.poll_data(poll_of(self.org, poll), staff=True))


class PollRemindView(Base):
    def post(self, request, poll, **kwargs):
        access.require_edit(self.scope)
        polls.remind(poll_of(self.org, poll), request.user)
        return Response(polls.poll_data(poll_of(self.org, poll), staff=True))


class PollMatchView(Base):
    def post(self, request, poll, **kwargs):
        access.require_edit(self.scope)
        match = polls.create_match(poll_of(self.org, poll), request.user, request.data)
        return Response(
            matches.match_data(match_of(self.org, match.pk), staff=True, booking=True), status=201
        )
