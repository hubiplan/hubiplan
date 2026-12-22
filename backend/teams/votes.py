"""Spieler des Spiels: Abstimmung nach einem Spiel.

Mit dem Schalter ``Team.player_vote`` stimmen nach jedem Spiel die Beteiligten ab, wer am besten
gespielt hat: ab Anpfiff drei Tage lang, Spieler für Kinder über die Eltern, Trainer und
Betreuer ebenso. Wählbar sind die Spieler, die dabei waren: die nominierten, wenn eine
Aufstellung bekannt gegeben ist, sonst die mit Zusage, sonst alle Spieler des Kaders. Sich selbst
wählt niemand.

Bis zum Ende sieht jede Person nur ihre eigene Stimme und wie viele abgestimmt haben; danach
alle das Ergebnis (bei Gleichstand mehrere). Wer wen gewählt hat, sieht niemand.
"""

from __future__ import annotations

import datetime

from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext as _
from rest_framework.exceptions import ValidationError

from .models import STAFF, Match, MatchReply, MatchSquad, MatchVote
from .services import person_name

VOTE_DAYS = 3


def until(match: Match) -> datetime.datetime:
    return match.event.starts_at + datetime.timedelta(days=VOTE_DAYS)


def is_open(match: Match, now=None) -> bool:
    now = now or timezone.now()
    return (
        match.team.player_vote
        and match.status != Match.Status.CANCELLED
        and match.event.starts_at <= now < until(match)
    )


def is_closed(match: Match, now=None) -> bool:
    return match.team.player_vote and (now or timezone.now()) >= until(match)


def candidates(match: Match) -> list[int]:
    """Spieler, die dabei waren (Reihenfolge wie im Kader)."""
    players = list(
        match.team.members.exclude(role__in=STAFF)
        .order_by("pk")
        .values_list("membership_id", flat=True)
    )
    if match.squad_sent_at:
        squad = set(
            match.squad.filter(status=MatchSquad.Status.NOMINATED).values_list(
                "membership_id", flat=True
            )
        )
        if squad:
            return [m for m in players if m in squad]
    yes = set(
        match.replies.filter(answer=MatchReply.Answer.YES).values_list("membership_id", flat=True)
    )
    if yes:
        return [m for m in players if m in yes]
    return players


def may_vote(match: Match, membership_id: int | None) -> bool:
    """Wer abstimmen darf: Beteiligte und Trainer oder Betreuer der Mannschaft."""
    if membership_id is None or not is_open(match):
        return False
    if membership_id in candidates(match):
        return True
    return match.team.members.filter(membership_id=membership_id, role__in=STAFF).exists()


@transaction.atomic
def cast(match: Match, membership_id: int, player) -> MatchVote | None:
    """Eigene Stimme abgeben, ändern oder (``player`` leer) zurücknehmen."""
    if not match.team.player_vote:
        raise ValidationError({"player": _("Für diese Mannschaft gibt es keine Abstimmung.")})
    if not is_open(match):
        raise ValidationError({"player": _("Die Abstimmung läuft gerade nicht.")})
    if not may_vote(match, membership_id):
        raise ValidationError({"player": _("Abstimmen dürfen nur die Beteiligten.")})
    if player in (None, ""):
        MatchVote.objects.filter(match=match, voter_id=membership_id).delete()
        return None
    try:
        player_id = int(player)
    except (TypeError, ValueError):
        raise ValidationError({"player": _("Bitte einen Spieler wählen.")}) from None
    if player_id == membership_id:
        raise ValidationError({"player": _("Sich selbst wählt man nicht.")})
    if player_id not in candidates(match):
        raise ValidationError({"player": _("Bitte einen Spieler wählen, der dabei war.")})
    vote, _created = MatchVote.objects.update_or_create(
        match=match,
        voter_id=membership_id,
        defaults={"organization": match.organization, "player_id": player_id},
    )
    return vote


def winners(match: Match) -> list[dict]:
    """Ergebnis nach dem Ende: die Spieler mit den meisten Stimmen."""
    counts: dict[int, int] = {}
    for player_id in match.votes.values_list("player_id", flat=True):
        counts[player_id] = counts.get(player_id, 0) + 1
    if not counts:
        return []
    best = max(counts.values())
    names = {
        row.membership_id: person_name(row.membership)
        for row in match.team.members.filter(membership__isnull=False).select_related(
            "membership__person"
        )
    }
    return sorted(
        (
            {"membership": m, "name": names.get(m, ""), "votes": n}
            for m, n in counts.items()
            if n == best
        ),
        key=lambda row: row["name"].lower(),
    )


def vote_data(match: Match, membership_id: int | None) -> dict | None:
    """Stand der Abstimmung für die Anzeige; None, wenn die Mannschaft nicht abstimmt."""
    if not match.team.player_vote or match.status == Match.Status.CANCELLED:
        return None
    open_now = is_open(match)
    data = {
        "open": open_now,
        "until": until(match),
        "closed": is_closed(match),
        "votes": match.votes.count(),
        "can_vote": False,
        "my_choice": None,
        "candidates": [],
        "winners": winners(match) if is_closed(match) else [],
    }
    if open_now and may_vote(match, membership_id):
        names = {
            row.membership_id: person_name(row.membership)
            for row in match.team.members.filter(membership__isnull=False).select_related(
                "membership__person"
            )
        }
        data["can_vote"] = True
        data["my_choice"] = (
            match.votes.filter(voter_id=membership_id).values_list("player_id", flat=True).first()
        )
        data["candidates"] = [
            {"membership": m, "name": names.get(m, "")}
            for m in candidates(match)
            if m != membership_id
        ]
    return data


def awards(match_ids) -> dict[int, int]:
    """Wie oft jeder Spieler Spieler des Spiels war (beendete Abstimmungen, Gleichstand zählt
    für alle)."""
    out: dict[int, int] = {}
    now = timezone.now()
    for match in Match.objects.filter(pk__in=match_ids).select_related("team", "event"):
        if not is_closed(match, now):
            continue
        for row in winners(match):
            out[row["membership"]] = out.get(row["membership"], 0) + 1
    return out


def recent_matches(team, now=None) -> list[Match]:
    """Beendete Spiele, deren Abstimmung läuft oder höchstens drei Tage vorbei ist.

    Für die Übersicht der Apps: dort stehen sonst nur kommende Spiele.
    """
    if not team.player_vote:
        return []
    now = now or timezone.now()
    since = now - datetime.timedelta(days=2 * VOTE_DAYS)
    return list(
        Match.objects.filter(team=team, event__ends_at__lt=now, event__starts_at__gte=since)
        .exclude(status=Match.Status.CANCELLED)
        .select_related("event", "team")
        .prefetch_related("replies", "squad")
        .order_by("-event__starts_at", "-pk")[:3]
    )
