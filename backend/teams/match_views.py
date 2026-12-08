"""Spiele in der Verwaltung des Vereins (``/api/orgs/<Verein>/teams/…``).

- ``<Mannschaft>/matches/``: Spiele der Mannschaft (``?vergangen=1``: gespielte); POST legt
  ein Spiel an
- ``<Mannschaft>/matches/import/``: POST mit ``text`` (Tabelle als CSV) legt mehrere an
- ``matches/<Spiel>/``: Spiel mit Antworten und Aufstellung; PATCH, DELETE
- ``matches/<Spiel>/replies/``: POST trägt eine Antwort für eine Kaderperson ein
- ``<Mannschaft>/feed/``: POST ruft den Kalenderlink des Verbands jetzt ab
- ``<Mannschaft>/stats/``: Saisonbilanz mit Torschützen und Einsätzen
- ``matches/<Spiel>/result/``: PUT trägt das Ergebnis ein (``clear`` nimmt es zurück)
- ``matches/<Spiel>/squad/``: PUT ersetzt Nominierung und Aufstellung;
  ``matches/<Spiel>/squad/publish/``: POST gibt sie dem Kader bekannt

Lesen mit ``teams.view``, alles andere mit ``teams.edit``.
"""

from __future__ import annotations

from django.shortcuts import get_object_or_404
from django.utils.translation import gettext as _
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response

from . import access, feed, matches, results
from .models import Match, MatchReply
from .views import Base

MAX_TEXT = 200_000


def match_of(org, pk) -> Match:
    return get_object_or_404(
        Match.objects.select_related("event", "team").prefetch_related("replies", "squad"),
        organization=org,
        pk=pk,
    )


class MatchListView(Base):
    def get(self, request, pk, **kwargs):
        team = self.team(pk)
        past = request.query_params.get("vergangen") == "1"
        rows = matches.matches_of(team, upcoming=not past)
        if past:
            rows = rows.reverse()
        return Response(
            {
                "matches": [matches.match_data(m, staff=True, booking=True) for m in rows[:200]],
                **matches.choices(),
                "can_edit": self.scope.can_edit,
            }
        )

    def post(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        match = matches.create_match(self.team(pk), request.user, request.data)
        return Response(
            matches.match_data(match_of(self.org, match.pk), staff=True, booking=True), status=201
        )


class MatchImportView(Base):
    def post(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        text = str(request.data.get("text") or "")
        if len(text) > MAX_TEXT:
            raise ValidationError({"file": _("Die Tabelle ist zu groß.")})
        created = matches.import_matches(self.team(pk), request.user, text)
        return Response({"created": len(created)}, status=201)


class FeedSyncView(Base):
    def post(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        return Response(feed.sync_now(self.team(pk)))


class MatchDetailView(Base):
    def get(self, request, match, **kwargs):
        return Response(matches.match_data(match_of(self.org, match), staff=True, booking=True))

    def patch(self, request, match, **kwargs):
        access.require_edit(self.scope)
        matches.update_match(match_of(self.org, match), request.user, request.data)
        return Response(matches.match_data(match_of(self.org, match), staff=True, booking=True))

    def delete(self, request, match, **kwargs):
        access.require_edit(self.scope)
        matches.delete_match(match_of(self.org, match), request.user)
        return Response(status=204)


class MatchReplyView(Base):
    def post(self, request, match, **kwargs):
        access.require_edit(self.scope)
        found = match_of(self.org, match)
        try:
            membership_id = int(request.data.get("membership"))
        except (TypeError, ValueError):
            raise ValidationError({"membership": _("Bitte ein Mitglied wählen.")}) from None
        matches.set_reply(found, membership_id, request.data, by=MatchReply.By.STAFF)
        return Response(matches.match_data(match_of(self.org, match), staff=True, booking=True))


class MatchSquadView(Base):
    def put(self, request, match, **kwargs):
        access.require_edit(self.scope)
        matches.set_squad(match_of(self.org, match), request.user, request.data.get("squad"))
        return Response(matches.match_data(match_of(self.org, match), staff=True, booking=True))


class MatchPublishView(Base):
    def post(self, request, match, **kwargs):
        access.require_edit(self.scope)
        matches.publish_squad(match_of(self.org, match), request.user)
        return Response(matches.match_data(match_of(self.org, match), staff=True, booking=True))


class MatchResultView(Base):
    def put(self, request, match, **kwargs):
        access.require_edit(self.scope)
        results.set_result(match_of(self.org, match), request.user, request.data)
        return Response(matches.match_data(match_of(self.org, match), staff=True, booking=True))


class StatsView(Base):
    def get(self, request, pk, **kwargs):
        return Response(results.stats(self.team(pk)))
