"""Mannschaften auf der Webseite (Abschnitte „Mannschaft“ und „Spiele am Wochenende“).

Nur Mannschaften mit „Auf der Webseite zeigen“ (``Team.website``) in einer laufenden Saison.
Öffentlich sind Name, Liga, Altersklasse, Trainingszeiten und Spiele mit Ergebnis; keine
Namen von Spielern, Trainern oder Torschützen, keine Zu- und Absagen.
"""

from __future__ import annotations

import datetime

from django.utils import timezone

from access.modules import module_on

from .models import Match, Team
from .results import outcome
from .results import text as result_text
from .services import today, trainings

NEXT = 3
LAST = 3
MAX_WEEKEND = 40


def teams(org):
    """Mannschaften, die eine Webseite zeigen darf."""
    if not module_on(org, "teams"):
        return Team.objects.none()
    return Team.objects.filter(organization=org, website=True, season_end__gte=today())


def _match(m: Match) -> dict:
    event = m.event
    return {
        "team": m.team.name,
        "title": event.title,
        "opponent": m.opponent,
        "venue": m.venue,
        "venue_label": m.get_venue_display(),
        "kind_label": m.get_kind_display() if m.kind != Match.Kind.LEAGUE else "",
        "starts_at": event.starts_at.isoformat(),
        "location": event.location,
        "cancelled": m.status == Match.Status.CANCELLED,
        "result": result_text(m),
        "outcome": outcome(m) or "",
    }


def _public_matches(qs):
    # Abgesagte und verlegte bleiben sichtbar (mit Hinweis); Spiele ohne Ergebnis nach dem Anpfiff
    # erscheinen unter „Letzte Spiele“ erst mit Ergebnis
    return qs.select_related("event", "team")


def team_block(org, team_id) -> dict | None:
    team = teams(org).filter(pk=team_id).first()
    if team is None:
        return None
    now = timezone.now()
    rows = _public_matches(Match.objects.filter(team=team))
    upcoming = [_match(m) for m in rows.filter(event__starts_at__gte=now)[:NEXT]]
    last = [
        _match(m)
        for m in rows.filter(event__starts_at__lt=now, score_own__isnull=False).order_by(
            "-event__starts_at"
        )[:LAST]
    ]
    return {
        "name": team.name,
        "sport": team.sport,
        "league": team.league,
        "age_group": team.age_group,
        "trainings": [
            {k: g.get(k) for k in ("name", "weekday", "starts_at", "ends_at", "location")}
            for g in trainings(team)
        ],
        "upcoming": upcoming,
        "last": last,
    }


def weekend(day: datetime.date) -> tuple[datetime.date, datetime.date]:
    """Freitag bis Sonntag des laufenden Wochenendes; Montag bis Donnerstag das kommende."""
    weekday = day.weekday()  # Montag 0
    friday = day + datetime.timedelta(days=4 - weekday) if weekday <= 4 else day
    if weekday >= 5:
        friday = day - datetime.timedelta(days=weekday - 4)
    return friday, friday + datetime.timedelta(days=2)


def weekend_block(org) -> dict | None:
    first, last = weekend(timezone.localdate())
    tz = timezone.get_current_timezone()
    start = datetime.datetime.combine(first, datetime.time.min, tzinfo=tz)
    end = datetime.datetime.combine(last + datetime.timedelta(days=1), datetime.time.min, tzinfo=tz)
    rows = _public_matches(
        Match.objects.filter(
            team__in=teams(org), event__starts_at__gte=start, event__starts_at__lt=end
        ).order_by("event__starts_at", "pk")
    )[:MAX_WEEKEND]
    matches = [_match(m) for m in rows]
    if not matches:
        return None
    return {"from": first.isoformat(), "to": last.isoformat(), "matches": matches}
