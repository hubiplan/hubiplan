"""Ergebnisse und Saisonstatistik (Mannschaften Stufe 4).

Wie ein Ergebnis aussieht, hängt an der Sportart der Mannschaft (``Team.score_mode``):

- ``goals``: Tore oder Punkte (Fußball, Handball, Hockey, Basketball …), auf Wunsch mit
  Torschützen (``MatchScorer``).
- ``sets``: Sätze (Volleyball, Tischtennis, Badminton, Tennis …); der Endstand sind die
  gewonnenen Sätze, die einzelnen Sätze stehen in ``Match.sets``.
- ``plain``: nur der Endstand, für alle anderen Sportarten.

„automatisch“ wählt nach dem Text in ``Team.sport``. Mit dem Ergebnis gilt das Spiel als gespielt.
"""

from __future__ import annotations

import datetime
import re

from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext as _
from rest_framework.exceptions import ValidationError

from audit.log import record

from . import votes
from .models import STAFF, Match, MatchScorer, MatchSquad, Team
from .services import person_name

GOALS_SPORTS = (
    "fußball",
    "fussball",
    "futsal",
    "handball",
    "hockey",
    "basketball",
    "wasserball",
    "floorball",
    "unihockey",
    "rugby",
    "lacrosse",
    "football",
    "soccer",
)
SETS_SPORTS = (
    "volleyball",
    "tischtennis",
    "badminton",
    "tennis",
    "faustball",
    "squash",
    "prellball",
    "table tennis",
)
MAX_SETS = 7
MAX_SCORE = 9999  # Ringe beim Schießen gehen in die Tausende


def mode(team: Team) -> str:
    """Zählweise der Mannschaft: ausdrücklich gewählt oder nach der Sportart."""
    if team.score_mode != Team.ScoreMode.AUTO:
        return team.score_mode
    sport = (team.sport or "").lower()
    # Satzsportarten zuerst: „Tischtennis“ enthält „tennis“, „Beachvolleyball“ „volleyball“
    if any(word in sport for word in SETS_SPORTS):
        return Team.ScoreMode.SETS
    if any(word in sport for word in GOALS_SPORTS):
        return Team.ScoreMode.GOALS
    return Team.ScoreMode.PLAIN


def _number(value, field: str, high: int = MAX_SCORE) -> int:
    try:
        number = int(str(value).strip())
    except (TypeError, ValueError):
        raise ValidationError({field: _("Bitte eine Zahl angeben.")}) from None
    if not 0 <= number <= high:
        raise ValidationError({field: _("Bitte eine Zahl angeben.")})
    return number


def _sets(raw) -> list[list[int]]:
    if not isinstance(raw, list) or not 1 <= len(raw) <= MAX_SETS:
        raise ValidationError({"sets": _("Bitte die Sätze angeben (höchstens sieben).")})
    out = []
    for row in raw:
        if not isinstance(row, (list, tuple)) or len(row) != 2:
            raise ValidationError({"sets": _("Bitte die Sätze angeben (höchstens sieben).")})
        own, opp = _number(row[0], "sets", 99), _number(row[1], "sets", 99)
        if own == opp:
            raise ValidationError({"sets": _("Ein Satz endet nicht unentschieden.")})
        out.append([own, opp])
    return out


def outcome(match: Match) -> str | None:
    if match.score_own is None or match.score_opponent is None:
        return None
    if match.score_own > match.score_opponent:
        return "win"
    if match.score_own < match.score_opponent:
        return "loss"
    return "draw"


def text(match: Match) -> str:
    """„3:1“, bei Sätzen „3:1 (25:20, 23:25, 25:18, 25:19)“, dazu ein Zusatz wie „n. V.“."""
    if match.score_own is None or match.score_opponent is None:
        return ""
    # Aus Sicht der Paarung: Heimmannschaft zuerst
    own, opp = match.score_own, match.score_opponent
    swap = match.venue == Match.Venue.AWAY
    line = f"{opp}:{own}" if swap else f"{own}:{opp}"
    if match.sets:
        parts = [f"{b}:{a}" if swap else f"{a}:{b}" for a, b in match.sets]
        line += f" ({', '.join(parts)})"
    if match.result_note:
        line += f" {match.result_note}"
    return line


def result_data(match: Match) -> dict | None:
    if match.score_own is None:
        return None
    return {
        "own": match.score_own,
        "opponent": match.score_opponent,
        "sets": match.sets or [],
        "note": match.result_note,
        "text": text(match),
        "outcome": outcome(match),
    }


def scorers_data(match: Match) -> list[dict]:
    return [
        {"membership": s.membership_id, "name": person_name(s.membership), "goals": s.goals}
        for s in match.scorers.select_related("membership__person")
    ]


@transaction.atomic
def set_result(match: Match, user, data) -> Match:
    """Ergebnis eintragen oder (``clear``) zurücknehmen."""
    match = Match.objects.select_for_update().select_related("team", "event").get(pk=match.pk)
    if data.get("clear"):
        match.score_own = match.score_opponent = None
        match.sets = []
        match.result_note = ""
        match.scorers.all().delete()
        if match.status == Match.Status.PLAYED:
            match.status = Match.Status.SCHEDULED
        match.version += 1
        match.save()
        record(match.organization, user, "update", match, {"Ergebnis": ["…", None]})
        return match
    if match.event.starts_at > timezone.now() + datetime.timedelta(hours=1):
        raise ValidationError({"own": _("Das Spiel hat noch nicht begonnen.")})
    if match.status == Match.Status.CANCELLED:
        raise ValidationError({"own": _("Das Spiel ist abgesagt.")})
    how = mode(match.team)
    if how == Team.ScoreMode.SETS:
        sets = _sets(data.get("sets"))
        own = sum(1 for a, b in sets if a > b)
        opp = len(sets) - own
    else:
        sets = []
        own = _number(data.get("own"), "own")
        opp = _number(data.get("opponent"), "opponent")
    note = str(data.get("note") or "").strip()[:40]
    note = re.sub(r"\s+", " ", note)
    rows = data.get("scorers") or []
    if rows and how != Team.ScoreMode.GOALS:
        raise ValidationError({"scorers": _("Torschützen gibt es nur bei Toren oder Punkten.")})
    if not isinstance(rows, list) or len(rows) > 40:
        raise ValidationError({"scorers": _("Ungültige Torschützen.")})
    kader = set(match.team.members.exclude(role__in=STAFF).values_list("membership_id", flat=True))
    scorers: dict[int, int] = {}
    for row in rows:
        if not isinstance(row, dict):
            raise ValidationError({"scorers": _("Ungültige Torschützen.")})
        try:
            membership = int(row.get("membership"))
        except (TypeError, ValueError):
            raise ValidationError({"scorers": _("Ungültige Torschützen.")}) from None
        if membership not in kader:
            raise ValidationError({"scorers": _("Torschützen kommen aus dem Kader.")})
        goals = _number(row.get("goals") or 1, "scorers", 99)
        if goals:
            scorers[membership] = scorers.get(membership, 0) + goals
    if sum(scorers.values()) > own:
        raise ValidationError({"scorers": _("Mehr Tore als im Ergebnis.")})
    before = text(match)
    match.score_own, match.score_opponent, match.sets, match.result_note = own, opp, sets, note
    match.status = Match.Status.PLAYED
    match.version += 1
    match.save()
    match.scorers.all().delete()
    MatchScorer.objects.bulk_create(
        MatchScorer(organization=match.organization, match=match, membership_id=m, goals=g)
        for m, g in scorers.items()
    )
    record(match.organization, user, "update", match, {"Ergebnis": [before or None, text(match)]})
    return match


def stats(team: Team) -> dict:
    """Saisonbilanz der Mannschaft: Spiele, Siege, Unentschieden, Niederlagen, Tore oder Sätze,
    Torschützen und Einsätze (nominiert in gespielten Spielen)."""
    played = list(
        Match.objects.filter(team=team, score_own__isnull=False).exclude(
            status=Match.Status.CANCELLED
        )
    )
    table = {"played": len(played), "won": 0, "drawn": 0, "lost": 0, "for": 0, "against": 0}
    for m in played:
        table[{"win": "won", "draw": "drawn", "loss": "lost"}[outcome(m)]] += 1
        table["for"] += m.score_own
        table["against"] += m.score_opponent
    ids = [m.pk for m in played]
    goals: dict[int, int] = {}
    for s in MatchScorer.objects.filter(match_id__in=ids):
        goals[s.membership_id] = goals.get(s.membership_id, 0) + s.goals
    apps: dict[int, int] = {}
    for s in MatchSquad.objects.filter(match_id__in=ids, status=MatchSquad.Status.NOMINATED):
        apps[s.membership_id] = apps.get(s.membership_id, 0) + 1
    # Spieler des Spiels (beendete Abstimmungen); ohne Abstimmung bleibt die Spalte weg
    # (auch Spiele ohne eingetragenes Ergebnis)
    best = (
        votes.awards(
            Match.objects.filter(team=team)
            .exclude(status=Match.Status.CANCELLED)
            .values_list("pk", flat=True)
        )
        if team.player_vote
        else {}
    )
    rows = []
    for member in team.members.exclude(role__in=STAFF).select_related("membership__person"):
        mid = member.membership_id
        rows.append(
            {
                "membership": mid,
                "name": person_name(member.membership),
                "appearances": apps.get(mid, 0),
                "goals": goals.get(mid, 0),
                "player_of_match": best.get(mid, 0),
            }
        )
    rows.sort(key=lambda r: (-r["goals"], -r["appearances"], r["name"].lower()))
    return {"mode": mode(team), "table": table, "players": rows, "player_vote": team.player_vote}
