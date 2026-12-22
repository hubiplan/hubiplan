"""Spiele einer Mannschaft: anlegen, ändern, Zu- und Absagen, Nominierung (docs/mannschaften.md).

Jedes Spiel hat genau einen Termin. Der Termin ist „nur Mannschaft“ (Kader, Erziehungsberechtigte
über den Zugang des Kindes und wer Mannschaften sehen darf) oder, wenn die Mannschaft es so
eingestellt hat, für alle Mitglieder sichtbar. Geändert wird er nur über das Spiel
(``Event.managed_by = "teams"``).
"""

from __future__ import annotations

import csv
import datetime
import io

from django.db import transaction
from django.db.models import Q
from django.utils import timezone
from django.utils.translation import gettext as _
from rest_framework.exceptions import APIException, ValidationError

from audit.log import diff, record, snapshot
from events import aenderung
from events.models import Event
from events.services import register_visibility
from qualifications.models import Qualification

from . import home_games, results, votes
from .models import STAFF, Match, MatchReply, MatchSquad, Team, TeamMember
from .services import person_name

MANAGED_BY = "teams"
TEXT_LIMITS = {"opponent": 100, "number": 30, "meeting_point": 200, "note": 500}
EVENT_LIMITS = {"location": 200, "address": 300}
MAX_IMPORT = 200


class Conflict(APIException):
    status_code = 409
    default_detail = "Das Spiel wurde inzwischen geändert. Bitte neu laden."
    default_code = "conflict"


# --- Sichtbarkeit der Termine „nur Mannschaft“ (bei events.services angemeldet) ---


def visible(viewer) -> Q:
    """Termine „nur Mannschaft“ für eine Sicht auf den Kalender: im Mitgliederbereich die Spiele
    der eigenen Mannschaften (der Zugang eines Erziehungsberechtigten zeigt die des Kindes), in
    der Verwaltung alle Spiele des Vereins für wer Mannschaften sehen darf."""
    team = Event.Visibility.TEAM
    if viewer.kind == "member" and viewer.membership_id:
        return Q(
            organization=viewer.org,
            visibility=team,
            team_match__team__members__membership_id=viewer.membership_id,
        )
    if viewer.kind == "org" and ("teams.view" in viewer.perms or "teams.edit" in viewer.perms):
        return Q(organization=viewer.org, visibility=team)
    return Q(pk__in=[])


# --- Eingaben ---


def _moment(value, field: str) -> datetime.datetime:
    """„2026-12-12T15:00“ (deutsche Zeit) oder mit Zeitzone."""
    try:
        moment = datetime.datetime.fromisoformat(str(value).strip())
    except (TypeError, ValueError):
        raise ValidationError({field: _("Bitte Datum und Uhrzeit angeben.")}) from None
    if timezone.is_naive(moment):
        moment = timezone.make_aware(moment)
    return moment


def _time(value, field: str) -> datetime.time | None:
    if value in (None, ""):
        return None
    try:
        return datetime.time.fromisoformat(str(value).strip())
    except ValueError:
        raise ValidationError({field: _("Bitte eine Uhrzeit wie 13:30 angeben.")}) from None


def _choice(value, choices, field: str) -> str:
    value = str(value or "")
    if value not in {v for v, _label in choices}:
        raise ValidationError({field: _("Unbekannte Angabe.")})
    return value


def _text(data, key: str, limit: int) -> str:
    value = str(data.get(key) or "").strip()
    if len(value) > limit:
        raise ValidationError({key: _("Höchstens {n} Zeichen.").format(n=limit)})
    return value


def title_of(team: Team, opponent: str, venue: str) -> str:
    own = team.short_name or team.name
    if venue == Match.Venue.AWAY:
        return f"{opponent} – {own}"[:200]
    return f"{own} – {opponent}"[:200]


def _visibility(team: Team) -> str:
    return Event.Visibility.MEMBERS if team.matches_public else Event.Visibility.TEAM


# --- Anlegen, ändern, löschen ---


def _apply(match: Match, event: Event, data, *, partial: bool) -> set[str]:
    """Übernimmt die Angaben in Spiel und Termin; zurück: was sich am Termin geändert hat
    (``time``, ``place``) für die Nachricht an den Kader."""
    changed: set[str] = set()
    for key, limit in TEXT_LIMITS.items():
        if key in data or not partial:
            setattr(match, key, _text(data, key, limit))
    if not match.opponent:
        raise ValidationError({"opponent": _("Bitte den Gegner angeben.")})
    if "venue" in data or not partial:
        match.venue = _choice(data.get("venue") or Match.Venue.HOME, Match.Venue.choices, "venue")
    if "kind" in data or not partial:
        match.kind = _choice(data.get("kind") or Match.Kind.LEAGUE, Match.Kind.choices, "kind")
    if "status" in data:
        match.status = _choice(data.get("status"), Match.Status.choices, "status")
    if "starts_at" in data or not partial:
        start = _moment(data.get("starts_at"), "starts_at")
        if start != event.starts_at:
            changed.add("time")
        event.starts_at = start
        event.ends_at = start + datetime.timedelta(minutes=match.team.match_minutes)
    for key, limit in EVENT_LIMITS.items():
        if key in data or not partial:
            value = _text(data, key, limit)
            if value != getattr(event, key):
                changed.add("place")
            setattr(event, key, value)
    if "meeting_at" in data or not partial:
        meeting = _time(data.get("meeting_at"), "meeting_at")
        match.meeting_at = (
            timezone.make_aware(
                datetime.datetime.combine(timezone.localdate(event.starts_at), meeting)
            )
            if meeting
            else None
        )
    if match.meeting_at and match.meeting_at > event.starts_at:
        raise ValidationError({"meeting_at": _("Der Treffpunkt liegt nach dem Anpfiff.")})
    event.title = title_of(match.team, match.opponent, match.venue)
    event.description = match.note
    cancelled = match.status == Match.Status.CANCELLED
    if cancelled != event.is_cancelled:
        changed.add("cancel" if cancelled else "time")
    event.is_cancelled = cancelled
    event.visibility = _visibility(match.team)
    return changed


def at_home_venue(event: Event, venue) -> None:
    """Ort des Heimspiels: der Ort der Heimspielstätte (Name, Anschrift, Anfahrt), sonst ihr
    Name. So zeigen Spieltermin und Belegung der Halle auf denselben Ort."""
    place = venue.place if venue.place_id else None
    if place is None:
        event.location = venue.title[:200]
        return
    pick = place.effective()
    event.location = pick["name"][:200]
    event.address = pick["address"][:300]
    event.directions = pick["directions"][:1000]
    event.latitude, event.longitude = pick["latitude"], pick["longitude"]


@transaction.atomic
def create_match(team: Team, user, data) -> Match:
    event = Event(
        organization=team.organization,
        department_id=team.department_id,
        managed_by=MANAGED_BY,
        created_by=user,
    )
    match = Match(organization=team.organization, team=team, created_by=user)
    _apply(match, event, data, partial=False)
    if match.venue == Match.Venue.HOME and not event.location and team.home_venue_id:
        at_home_venue(event, team.home_venue)
    event.save()
    match.event = event
    match.save()
    record(team.organization, user, "create", match, {"Spiel": [None, event.title]})
    home_games.sync(match, user)
    return match


@transaction.atomic
def update_match(match: Match, user, data) -> Match:
    match = Match.objects.select_for_update().select_related("event", "team").get(pk=match.pk)
    if "version" in data and str(data["version"]) != str(match.version):
        raise Conflict()
    event = match.event
    vorher = aenderung.merke(event)
    before = snapshot(match) | {"title": event.title, "starts_at": _when(event.starts_at)}
    changed = _apply(match, event, data, partial=True)
    if changed & {"time", "place"}:
        event.changed_at = timezone.now()
    event.version += 1
    event.save()
    aenderung.geaendert(event, vorher, user)
    match.version += 1
    match.save()
    after = snapshot(match) | {"title": event.title, "starts_at": _when(event.starts_at)}
    changes = diff(before, after)
    if changes:
        record(match.organization, user, "update", match, changes)
    home_games.sync(match, user)
    if changed and match.asked_at and event.starts_at > timezone.now():
        from . import notify

        notify.later(match, "cancel" if "cancel" in changed else "change")
    return match


@transaction.atomic
def delete_match(match: Match, user) -> None:
    record(match.organization, user, "delete", match, {"Spiel": [match.event.title, None]})
    home_games.release(match)
    event = match.event
    match.delete()
    event.delete()


def delete_events(team: Team) -> None:
    home_games.release_team(team)
    Event.objects.filter(team_match__team=team).delete()


def sync_visibility(team: Team) -> None:
    """Nach „Spiele für alle Mitglieder sichtbar“: die Termine der Mannschaft nachziehen."""
    Event.objects.filter(team_match__team=team).update(visibility=_visibility(team))


# --- Spiele aus einer Tabelle (CSV) ---

COLUMNS = {
    "datum": "date",
    "date": "date",
    "uhrzeit": "time",
    "zeit": "time",
    "time": "time",
    "anpfiff": "time",
    "gegner": "opponent",
    "opponent": "opponent",
    "heim": "venue",
    "heim/auswärts": "venue",
    "venue": "venue",
    "ort": "location",
    "spielort": "location",
    "location": "location",
    "anschrift": "address",
    "address": "address",
    "art": "kind",
    "kind": "kind",
    "spielnummer": "number",
    "number": "number",
}
VENUES = {
    "h": Match.Venue.HOME,
    "heim": Match.Venue.HOME,
    "home": Match.Venue.HOME,
    "a": Match.Venue.AWAY,
    "auswärts": Match.Venue.AWAY,
    "away": Match.Venue.AWAY,
    "n": Match.Venue.NEUTRAL,
    "neutral": Match.Venue.NEUTRAL,
}
KINDS = {
    "liga": Match.Kind.LEAGUE,
    "league": Match.Kind.LEAGUE,
    "meisterschaft": Match.Kind.LEAGUE,
    "pokal": Match.Kind.CUP,
    "cup": Match.Kind.CUP,
    "freundschaftsspiel": Match.Kind.FRIENDLY,
    "friendly": Match.Kind.FRIENDLY,
    "turnier": Match.Kind.TOURNAMENT,
    "tournament": Match.Kind.TOURNAMENT,
}


def _day(value: str) -> datetime.date:
    value = value.strip()
    for pattern in ("%d.%m.%Y", "%d.%m.%y", "%Y-%m-%d"):
        try:
            return datetime.datetime.strptime(value, pattern).date()
        except ValueError:
            continue
    raise ValueError(value)


def parse_csv(text: str) -> list[dict]:
    """Zeilen einer Tabelle (Semikolon oder Komma) mit Kopfzeile: Datum, Uhrzeit, Gegner,
    Heim/Auswärts, Ort, Anschrift, Art, Spielnummer. Fehler nennen die Zeile."""
    sample = text[:2000]
    delimiter = ";" if sample.count(";") >= sample.count(",") else ","
    reader = csv.reader(io.StringIO(text), delimiter=delimiter)
    rows = [r for r in reader if any(cell.strip() for cell in r)]
    if not rows:
        raise ValidationError({"file": _("Die Tabelle ist leer.")})
    header = [COLUMNS.get(cell.strip().lower().lstrip("﻿"), "") for cell in rows[0]]
    if not {"date", "opponent"} <= set(header):
        raise ValidationError({"file": _("Es fehlen die Spalten „Datum“ und „Gegner“.")})
    if len(rows) - 1 > MAX_IMPORT:
        raise ValidationError({"file": _("Höchstens {n} Spiele auf einmal.").format(n=MAX_IMPORT)})
    result = []
    for line, row in enumerate(rows[1:], start=2):
        values = {key: cell.strip() for key, cell in zip(header, row, strict=False) if key}
        try:
            day = _day(values.get("date", ""))
            clock = _time(values.get("time") or "00:00", "time")
        except (ValueError, ValidationError):
            raise ValidationError(
                {"file": _("Zeile {n}: Datum oder Uhrzeit unlesbar.").format(n=line)}
            ) from None
        venue = VENUES.get(values.get("venue", "").lower(), Match.Venue.HOME)
        result.append(
            {
                "starts_at": datetime.datetime.combine(day, clock).isoformat(timespec="minutes"),
                "opponent": values.get("opponent", ""),
                "venue": venue,
                "location": values.get("location", ""),
                "address": values.get("address", ""),
                "kind": KINDS.get(values.get("kind", "").lower(), Match.Kind.LEAGUE),
                "number": values.get("number", ""),
                "line": line,
            }
        )
    return result


@transaction.atomic
def import_matches(team: Team, user, text: str) -> list[Match]:
    created = []
    for row in parse_csv(text):
        line = row.pop("line")
        try:
            created.append(create_match(team, user, row))
        except ValidationError as error:
            detail = error.detail if isinstance(error.detail, dict) else {"": error.detail}
            message = "; ".join(str(v[0] if isinstance(v, list) else v) for v in detail.values())
            raise ValidationError(
                {"file": _("Zeile {n}: {fehler}").format(n=line, fehler=message)}
            ) from None
    return created


# --- Zu- und Absagen ---


def players(team: Team):
    return team.members.filter(role=TeamMember.Role.PLAYER)


def can_reply(match: Match) -> bool:
    return match.status != Match.Status.CANCELLED and match.event.starts_at > timezone.now()


@transaction.atomic
def set_reply(match: Match, membership_id: int, data, *, by: str) -> MatchReply | None:
    if not can_reply(match):
        raise ValidationError({"answer": _("Für dieses Spiel gibt es keine Antwort mehr.")})
    if not match.team.members.filter(membership_id=membership_id).exists():
        raise ValidationError({"membership": _("Nur der Kader antwortet.")})
    answer = str(data.get("answer") or "")
    if answer == "":
        MatchReply.objects.filter(match=match, membership_id=membership_id).delete()
        return None
    answer = _choice(answer, MatchReply.Answer.choices, "answer")
    note = _text(data, "note", 200)
    reply, _created = MatchReply.objects.update_or_create(
        match=match,
        membership_id=membership_id,
        defaults={"organization": match.organization, "answer": answer, "note": note, "by": by},
    )
    return reply


def summary(match: Match) -> dict:
    """Ampel: Zusagen der Spieler gegen die Mindestzahl der Mannschaft."""
    ids = set(players(match.team).values_list("membership_id", flat=True))
    answers = {r.membership_id: r.answer for r in match.replies.all() if r.membership_id in ids}
    yes = sum(1 for a in answers.values() if a == MatchReply.Answer.YES)
    maybe = sum(1 for a in answers.values() if a == MatchReply.Answer.MAYBE)
    no = sum(1 for a in answers.values() if a == MatchReply.Answer.NO)
    minimum = match.team.min_players
    if minimum is None:
        light = ""
    elif yes >= minimum:
        light = "green"
    elif yes + maybe >= minimum:
        light = "yellow"
    else:
        light = "red"
    return {
        "yes": yes,
        "maybe": maybe,
        "no": no,
        "open": len(ids) - len(answers),
        "players": len(ids),
        "min_players": minimum,
        "light": light,
    }


# --- Nominierung und Aufstellung ---


def pass_missing(match: Match, membership_ids) -> set[int]:
    """Kaderpersonen ohne gültige Spielberechtigung am Spieltag (nur ein Hinweis)."""
    kind = match.team.pass_kind_id
    if not kind:
        return set()
    day = timezone.localdate(match.event.starts_at)
    rows = (
        TeamMember.objects.filter(team=match.team, membership_id__in=list(membership_ids))
        .values_list("membership_id", "membership__person_id")
        .distinct()
    )
    by_person = {person: membership for membership, person in rows}
    valid = set(
        Qualification.objects.filter(
            kind_id=kind, person_id__in=list(by_person), acquired_on__lte=day
        )
        .filter(Q(valid_until__isnull=True) | Q(valid_until__gte=day))
        .values_list("person_id", flat=True)
    )
    return {membership for person, membership in by_person.items() if person not in valid}


@transaction.atomic
def set_squad(match: Match, user, rows) -> None:
    """Ersetzt Spieltagskader und Aufstellung: Liste aus ``membership``, ``status``
    (``nominated``/``reserve``), ``starting``, ``number``, ``position``."""
    if not isinstance(rows, list) or len(rows) > 60:
        raise ValidationError({"squad": _("Ungültige Aufstellung.")})
    kader = set(
        match.team.members.filter(membership__isnull=False).values_list("membership_id", flat=True)
    )
    wanted: dict[int, MatchSquad] = {}
    for row in rows:
        if not isinstance(row, dict):
            raise ValidationError({"squad": _("Ungültige Aufstellung.")})
        try:
            membership_id = int(row.get("membership"))
        except (TypeError, ValueError):
            raise ValidationError({"squad": _("Ungültige Aufstellung.")}) from None
        if membership_id not in kader:
            raise ValidationError({"squad": _("Nominiert wird nur aus dem Kader.")})
        status = _choice(
            row.get("status") or MatchSquad.Status.NOMINATED, MatchSquad.Status.choices, "status"
        )
        wanted[membership_id] = MatchSquad(
            organization=match.organization,
            match=match,
            membership_id=membership_id,
            status=status,
            starting=bool(row.get("starting")) and status == MatchSquad.Status.NOMINATED,
            number=_text(row, "number", 3),
            position=_text(row, "position", 40),
        )
    before = sorted(match.squad.values_list("membership_id", "status", "starting"))
    match.squad.all().delete()
    MatchSquad.objects.bulk_create(wanted.values())
    after = sorted((m, s.status, s.starting) for m, s in wanted.items())
    if before != after:
        record(
            match.organization,
            user,
            "update",
            match,
            {"Aufstellung": [len(before), len(after)]},
        )


def publish_squad(match: Match, user) -> int:
    """Aufstellung bekanntgeben: Nachricht an Nominierte und Ersatz."""
    ids = list(match.squad.values_list("membership_id", flat=True))
    if not ids:
        raise ValidationError({"squad": _("Bitte zuerst nominieren.")})
    match.squad_sent_at = timezone.now()
    match.save(update_fields=["squad_sent_at", "updated_at"])
    from . import notify

    notify.later(match, "squad")
    record(
        match.organization, user, "update", match, {"Aufstellung bekanntgegeben": [None, len(ids)]}
    )
    return len(ids)


# --- Ausgaben ---


def _when(moment) -> str | None:
    return timezone.localtime(moment).isoformat(timespec="minutes") if moment else None


def match_data(
    match: Match, *, staff: bool, membership_id: int | None = None, booking: bool = False
) -> dict:
    """Ein Spiel. ``staff``: Verwaltung oder Trainer (alle Antworten mit Bemerkung, Aufstellung
    vor der Bekanntgabe, Hinweise zur Spielberechtigung); sonst sieht der Kader Namen und
    Antworten ohne Bemerkung und die Aufstellung erst nach der Bekanntgabe. ``booking``: in der
    Verwaltung auch der Stand der Buchung von Halle oder Platz (Heimspiel)."""
    event = match.event
    data = {
        "id": match.pk,
        "team": {"id": match.team_id, "name": match.team.name},
        "title": event.title,
        "opponent": match.opponent,
        "venue": match.venue,
        "kind": match.kind,
        "number": match.number,
        "status": match.status,
        "starts_at": _when(event.starts_at),
        "ends_at": _when(event.ends_at),
        "location": event.location,
        "address": event.address,
        "meeting_at": timezone.localtime(match.meeting_at).strftime("%H:%M")
        if match.meeting_at
        else None,
        "meeting_point": match.meeting_point,
        "note": match.note,
        "event": event.pk,
        "version": match.version,
        "summary": summary(match),
        "asked_at": match.asked_at,
        "squad_sent_at": match.squad_sent_at,
        "open": can_reply(match),
        # Aus dem Kalender des Verbands: Anpfiff, Ort und Absage kommen von dort
        "from_feed": bool(match.remote_key),
        "result": results.result_data(match),
        "scorers": results.scorers_data(match),
        "score_mode": results.mode(match.team),
        "vote": votes.vote_data(match, membership_id),
    }
    # Antworten und Aufstellung gibt es nur für Mitglieder, nicht für Mitarbeitende als Trainer
    kader = list(
        match.team.members.filter(membership__isnull=False)
        .select_related("membership__person")
        .order_by("pk")
    )
    replies = {r.membership_id: r for r in match.replies.all()}
    if membership_id is not None:
        mine = replies.get(membership_id)
        data["my_reply"] = (
            {"answer": mine.answer, "note": mine.note, "by": mine.by} if mine else None
        )
    data["replies"] = [
        {
            "membership": row.membership_id,
            "name": person_name(row.membership),
            "role": row.role,
            "answer": replies[row.membership_id].answer if row.membership_id in replies else "",
            **(
                {
                    "note": replies[row.membership_id].note,
                    "by": replies[row.membership_id].by,
                }
                if staff and row.membership_id in replies
                else {}
            ),
        }
        for row in kader
    ]
    squad = list(match.squad.all())
    if staff or match.squad_sent_at:
        names_by_id = {row.membership_id: person_name(row.membership) for row in kader}
        data["squad"] = [
            {
                "membership": s.membership_id,
                "name": names_by_id.get(s.membership_id, ""),
                "status": s.status,
                "starting": s.starting,
                "number": s.number,
                "position": s.position,
            }
            for s in squad
        ]
    else:
        data["squad"] = []
    if staff:
        data["pass_missing"] = sorted(
            pass_missing(match, [row.membership_id for row in kader if row.role not in STAFF])
        )
        data["changes"] = [
            {
                "kind": c.kind,
                "label": c.get_kind_display(),
                "before": c.before,
                "after": c.after,
                "at": c.at,
            }
            for c in match.changes.all()[:20]
        ]
    if booking:
        data["booking"] = home_games.booking_data(match)
    return data


def matches_of(team: Team, *, upcoming: bool | None = None):
    rows = (
        Match.objects.filter(team=team)
        .select_related("event", "team")
        .prefetch_related("replies", "squad")
    )
    now = timezone.now()
    if upcoming is True:
        rows = rows.filter(event__ends_at__gte=now)
    elif upcoming is False:
        rows = rows.filter(event__ends_at__lt=now)
    return rows.order_by("event__starts_at", "pk")


def choices() -> dict:
    return {
        "venues": [{"value": v, "label": str(label)} for v, label in Match.Venue.choices],
        "kinds": [{"value": v, "label": str(label)} for v, label in Match.Kind.choices],
        "statuses": [{"value": v, "label": str(label)} for v, label in Match.Status.choices],
        "answers": [{"value": v, "label": str(label)} for v, label in MatchReply.Answer.choices],
        "squad_statuses": [
            {"value": v, "label": str(label)} for v, label in MatchSquad.Status.choices
        ],
    }


def open_matches(membership_id: int) -> list[int]:
    """Kommende Spiele mit verschickter Abfrage, auf die diese Kaderperson nicht geantwortet hat
    (nur Spieler; Trainer und Betreuer werden nicht abgefragt)."""
    return list(
        Match.objects.filter(
            team__members__membership_id=membership_id,
            team__members__role=TeamMember.Role.PLAYER,
            asked_at__isnull=False,
            status__in=(Match.Status.SCHEDULED, Match.Status.POSTPONED),
            event__starts_at__gt=timezone.now(),
        )
        .exclude(replies__membership_id=membership_id)
        .values_list("pk", flat=True)
        .distinct()
    )


def register() -> None:
    """Termine „nur Mannschaft“ sieht der Kader (``events.services.register_visibility``)."""
    register_visibility(visible)
