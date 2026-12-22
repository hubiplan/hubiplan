"""Mannschaften und Kader (Stufe 1): anlegen, ändern, Kader pflegen, Saisonwechsel.

Ein Kaderplatz gehört immer zu einem aktuellen Mitglied des Vereins. Wer zur nächsten Saison
aufrückt, entscheidet der Saisonwechsel: Kader übernehmen, nach Jahrgängen zuordnen oder leer
beginnen. Trainer, Co-Trainer und Betreuer kommen immer mit.
"""

from __future__ import annotations

import datetime

from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext as _
from django.utils.translation import gettext_noop
from rest_framework.exceptions import APIException, ValidationError

from access import leads
from audit.log import diff, record, snapshot
from circulars.recipients import club_base
from members.models import Gender, Membership
from members.personsearch import ordered
from organizations.models import Department
from qualifications.models import QualificationType
from training.models import TrainingGroup

from . import home_games
from .models import STAFF, Team, TeamMember, TeamTraining

# Eine Saison dauert höchstens so viele Tage
MAX_SEASON_DAYS = 2 * 366
TEXT_FIELDS = {"name": 100, "short_name": 20, "sport": 60, "age_group": 40, "league": 100}


def today() -> datetime.date:
    return timezone.localdate()


def holder_name(row) -> str:
    """Name aus einer Kaderzeile: Mitglied oder Mitarbeitende (``access/leads.py``)."""
    return row.employment.name if row.employment_id else person_name(row.membership)


def person_name(membership) -> str:
    person = membership.person
    if person.is_organization:
        return person.display_name
    return f"{person.first_name} {person.last_name}".strip()


def parse_day(value, field: str) -> datetime.date:
    if isinstance(value, datetime.date):
        return value
    try:
        return datetime.date.fromisoformat(str(value or "")[:10])
    except ValueError:
        raise ValidationError({field: _("Bitte ein gültiges Datum angeben.")}) from None


def _year(value, field: str) -> int | None:
    if value in (None, ""):
        return None
    try:
        year = int(value)
    except (TypeError, ValueError):
        year = 0
    if not 1900 <= year <= 2100:
        raise ValidationError({field: _("Bitte ein Jahr wie 2014 angeben.")})
    return year


# Zahlen der Mannschaft: (kleinster, größter Wert, Vorgabe; None = darf leer bleiben)
NUMBER_FIELDS = {
    "ask_days": (1, 60, 10),
    "min_players": (1, 99, None),
    "match_minutes": (15, 720, 120),
}


# Eingaben der Mannschaft: je Feld eine Prüfung ``(org, roher Wert, Feld) -> Wert``.
# Neue Felder bekommen hier eine Zeile; clean_team selbst kennt keine Felder.


def _text(limit: int, *, pflicht: bool = False):
    def pruefe(org, raw, key):
        value = str(raw or "").strip()
        if len(value) > limit:
            raise ValidationError({key: _("Höchstens {n} Zeichen.").format(n=limit)})
        if pflicht and not value:
            raise ValidationError({key: _("Bitte eine Bezeichnung angeben.")})
        return value

    return pruefe


def _auswahl(choices, default: str = ""):
    def pruefe(org, raw, key):
        value = str(raw or default)
        if value not in choices:
            raise ValidationError({key: _("Unbekannte Angabe.")})
        return value

    return pruefe


def _zahl(low: int, high: int, default: int | None):
    def pruefe(org, raw, key):
        if raw in (None, ""):
            if default is None:
                return None
            raw = default
        try:
            value = int(raw)
        except (TypeError, ValueError):
            raise ValidationError({key: _("Bitte eine Zahl angeben.")}) from None
        if not low <= value <= high:
            raise ValidationError(
                {key: _("Bitte eine Zahl von {a} bis {b} angeben.").format(a=low, b=high)}
            )
        return value

    return pruefe


def _eintrag(model, meldung: str):
    """Verweis auf eine Zeile der eigenen Einheit; leer ist erlaubt."""

    def pruefe(org, raw, key):
        if raw in (None, ""):
            return None
        row = model.objects.filter(organization=org, pk=raw if str(raw).isdigit() else 0).first()
        if row is None:
            raise ValidationError({key: _(meldung)})
        return row

    return pruefe


def _ja_nein(org, raw, key):
    return bool(raw)


def _tag(org, raw, key):
    return parse_day(raw, key)


def _jahrgang(org, raw, key):
    return _year(raw, key)


def _heimspielort(org, raw, key):
    return home_games.check_venue(org, raw)


TEAM_REGELN = {
    **{key: _text(limit, pflicht=key == "name") for key, limit in TEXT_FIELDS.items()},
    "gender": _auswahl(Team.Gender.values),
    "season_start": _tag,
    "season_end": _tag,
    "birth_year_from": _jahrgang,
    "birth_year_to": _jahrgang,
    "matches_public": _ja_nein,
    "score_mode": _auswahl(Team.ScoreMode.values, Team.ScoreMode.AUTO),
    "website": _ja_nein,
    "player_vote": _ja_nein,
    "feed_portal": _auswahl(Team.Portal.values, Team.Portal.AUTO),
    **{key: _zahl(*grenzen) for key, grenzen in NUMBER_FIELDS.items()},
    "pass_kind": _eintrag(QualificationType, gettext_noop("Unbekannte Qualifikation.")),
    "home_venue": _heimspielort,
    "department": _eintrag(Department, gettext_noop("Unbekannte Abteilung.")),
}


def clean_team(org, data, *, partial=False) -> dict:
    """Geprüfte Werte der Mannschaft; ``partial``: nur die mitgeschickten Felder."""
    return {
        key: pruefe(org, data.get(key), key)
        for key, pruefe in TEAM_REGELN.items()
        if not partial or key in data
    }


def _check(team: Team) -> None:
    if team.season_end < team.season_start:
        raise ValidationError({"season_end": _("Das Saisonende liegt vor dem Beginn.")})
    if (team.season_end - team.season_start).days > MAX_SEASON_DAYS:
        raise ValidationError({"season_end": _("Eine Saison dauert höchstens zwei Jahre.")})
    if team.birth_year_from and team.birth_year_to and team.birth_year_from > team.birth_year_to:
        raise ValidationError({"birth_year_to": _("Der letzte Jahrgang liegt vor dem ersten.")})


def _set_groups(team: Team, raw) -> None:
    if raw is None:
        return
    if not isinstance(raw, list):
        raise ValidationError({"training_groups": _("Bitte Trainingsgruppen auswählen.")})
    ids = {int(x) for x in raw if str(x).isdigit()}
    groups = set(
        TrainingGroup.objects.filter(organization=team.organization, pk__in=ids).values_list(
            "pk", flat=True
        )
    )
    if groups != ids:
        raise ValidationError({"training_groups": _("Unbekannte Trainingsgruppe.")})
    current = set(team.trainings.values_list("group_id", flat=True))
    team.trainings.filter(group_id__in=current - groups).delete()
    TeamTraining.objects.bulk_create(
        TeamTraining(organization=team.organization, team=team, group_id=pk)
        for pk in sorted(groups - current)
    )


@transaction.atomic
def create_team(org, user, data) -> Team:
    team = Team(organization=org, created_by=user, **clean_team(org, data))
    _check(team)
    if data.get("feed_url"):
        _set_feed(team, data.get("feed_url"))
    team.save()
    _set_groups(team, data.get("training_groups"))
    record(org, user, "create", team, diff({}, snapshot(team)))
    return team


def _score_mode(team: Team) -> str:
    from .results import mode

    return mode(team)


def _set_feed(team: Team, raw) -> bool:
    """Kalenderlink des Verbands setzen oder (leer) entfernen; zurück: ob er sich ändert."""
    from .feed import check_url, set_url, url_of

    url = check_url(raw)
    if url == url_of(team):
        return False
    set_url(team, url)
    return True


@transaction.atomic
def update_team(team: Team, user, data) -> Team:
    version = data.get("version")
    if version is not None and str(version) != str(team.version):
        exc = APIException(_("Die Mannschaft wurde inzwischen geändert. Bitte neu laden."))
        exc.status_code = 409
        raise exc
    before = snapshot(team)
    public_before = team.matches_public
    venue_before = team.home_venue_id
    for key, value in clean_team(team.organization, data, partial=True).items():
        setattr(team, key, value)
    _check(team)
    feed_changed = "feed_url" in data and _set_feed(team, data.get("feed_url"))
    team.version += 1
    team.save()
    groups_before = sorted(team.trainings.values_list("group_id", flat=True))
    _set_groups(team, data.get("training_groups"))
    changes = diff(before, snapshot(team))
    groups_after = sorted(team.trainings.values_list("group_id", flat=True))
    if groups_after != groups_before:
        changes["Trainingsgruppen"] = [groups_before, groups_after]
    if feed_changed:
        # Der Link selbst kommt nicht ins Protokoll (kann einen Zugang enthalten)
        changes["Kalenderlink"] = ["…", "…"]
    if changes:
        record(team.organization, user, "update", team, changes)
    if team.matches_public != public_before:
        from .matches import sync_visibility

        sync_visibility(team)
    if team.home_venue_id != venue_before:
        home_games.resync_team(team, user, drop=venue_before)
    return team


@transaction.atomic
def delete_team(team: Team, user) -> None:
    from .matches import delete_events

    record(team.organization, user, "delete", team, {"Mannschaft": [team.name, None]})
    # Die Termine der Spiele gehen mit (am Termin hängt das Spiel, nicht umgekehrt)
    delete_events(team)
    team.delete()


# --- Kader ---


def candidates(org):
    """Wer in einen Kader kann: aktuelle Mitglieder des Vereins."""
    return club_base(org)


def find_members(org, team: Team, term: str, limit: int = 20) -> list[dict]:
    term = term.strip().lower()
    if len(term) < 2:
        return []
    taken = set(team.members.values_list("membership_id", flat=True))
    rows = []
    for m in ordered(candidates(org).select_related("person")):
        name = person_name(m)
        if term in name.lower() or (m.club_number and term == m.club_number.lower()):
            birth = m.person.birth_date
            rows.append(
                {
                    "membership": m.pk,
                    "name": name,
                    "birth_year": birth.year if birth else None,
                    "in_team": m.pk in taken,
                }
            )
        if len(rows) >= limit:
            break
    return rows


def find_staff(org, team: Team, term: str) -> list[dict]:
    """Mitarbeitende, die Trainer oder Betreuer werden können."""
    term = term.strip().lower()
    if len(term) < 2:
        return []
    taken = set(team.members.values_list("employment_id", flat=True))
    return [
        {**row, "in_team": row["employment"] in taken}
        for row in leads.choices(org)
        if term in row["name"].lower() or term in row["activity"].lower()
    ]


def _membership(org, raw) -> Membership:
    m = candidates(org).filter(pk=raw if str(raw).isdigit() else 0).first()
    if m is None:
        raise ValidationError({"membership": _("Bitte ein aktuelles Mitglied wählen.")})
    return m


def _member_fields(data, *, partial=False) -> dict:
    out: dict = {}
    if not partial or "role" in data:
        role = str(data.get("role") or TeamMember.Role.PLAYER)
        if role not in TeamMember.Role.values:
            raise ValidationError({"role": _("Unbekannte Rolle.")})
        out["role"] = role
    for key, limit in (("number", 3), ("position", 40)):
        if not partial or key in data:
            value = str(data.get(key) or "").strip()
            if len(value) > limit:
                raise ValidationError({key: _("Höchstens {n} Zeichen.").format(n=limit)})
            out[key] = value
    return out


def _staff_role(role: str) -> None:
    if role not in STAFF:
        raise ValidationError(
            {"role": _("Mitarbeitende können nur Trainer, Co-Trainer oder Betreuer sein.")}
        )


def _add_staff(team: Team, user, data) -> TeamMember:
    employment = leads.require(team.organization, data.get("employment"))
    if team.members.filter(employment=employment).exists():
        raise ValidationError({"employment": _("Diese Person steht schon im Kader.")})
    fields = _member_fields({"role": TeamMember.Role.COACH, **dict(data.items())})
    _staff_role(fields["role"])
    row = TeamMember.objects.create(
        organization=team.organization, team=team, employment=employment, **fields
    )
    record(
        team.organization,
        user,
        "update",
        team,
        {"Kader": [None, f"{employment.name} ({row.get_role_display()})"]},
    )
    return row


def add_member(team: Team, user, data) -> TeamMember:
    if data.get("employment"):
        return _add_staff(team, user, data)
    membership = _membership(team.organization, data.get("membership"))
    if team.members.filter(membership=membership).exists():
        raise ValidationError({"membership": _("Dieses Mitglied steht schon im Kader.")})
    row = TeamMember.objects.create(
        organization=team.organization, team=team, membership=membership, **_member_fields(data)
    )
    record(
        team.organization,
        user,
        "update",
        team,
        {"Kader": [None, f"{person_name(membership)} ({row.get_role_display()})"]},
    )
    return row


def update_member(row: TeamMember, user, data) -> TeamMember:
    before = {"role": row.role, "number": row.number, "position": row.position}
    fields = _member_fields(data, partial=True)
    if row.employment_id and "role" in fields:
        _staff_role(fields["role"])
    for key, value in fields.items():
        setattr(row, key, value)
    row.save()
    after = {"role": row.role, "number": row.number, "position": row.position}
    changes = {f"Kader {holder_name(row)}: {k}": v for k, v in diff(before, after).items()}
    if changes:
        record(row.organization, user, "update", row.team, changes)
    return row


def remove_member(row: TeamMember, user) -> None:
    record(row.organization, user, "update", row.team, {"Kader": [holder_name(row), None]})
    row.delete()


# --- Daten für Oberfläche und Apps ---


def _group_row(group: TrainingGroup) -> dict:
    return {
        "id": group.pk,
        "name": group.name,
        "weekday": group.weekday,
        "starts_at": group.starts_at.strftime("%H:%M"),
        "ends_at": group.ends_at.strftime("%H:%M"),
        "location": group.location,
    }


def trainings(team: Team) -> list[dict]:
    groups = TrainingGroup.objects.filter(
        pk__in=team.trainings.values_list("group_id", flat=True)
    ).order_by("weekday", "starts_at", "pk")
    return [_group_row(g) for g in groups]


def member_rows(team: Team, *, private: bool = True) -> list[dict]:
    """Kader, Trainer zuerst. ``private``: mit Jahrgang (nur für die Verwaltung und Trainer)."""
    order = {role: i for i, role in enumerate([*STAFF, TeamMember.Role.PLAYER])}
    rows = []
    for m in team.members.select_related("membership__person", "employment"):
        birth = m.membership.person.birth_date if m.membership_id else None
        row = {
            "id": m.pk,
            "membership": m.membership_id,
            "employment": m.employment_id,
            "name": holder_name(m),
            "role": m.role,
            "role_label": m.get_role_display(),
            "number": m.number,
            "position": m.position,
        }
        if private:
            row["birth_year"] = birth.year if birth else None
        rows.append(row)
    rows.sort(
        key=lambda r: (
            order[r["role"]],
            r["number"].zfill(3) if r["number"] else "999",
            r["name"].lower(),
        )
    )
    return rows


def team_data(team: Team, *, detail: bool = False) -> dict:
    players = team.members.filter(role=TeamMember.Role.PLAYER).count()
    coaches = [
        holder_name(m)
        for m in team.members.filter(role=TeamMember.Role.COACH).select_related(
            "membership__person", "employment"
        )
    ]
    data = {
        "id": team.pk,
        "name": team.name,
        "short_name": team.short_name,
        "sport": team.sport,
        "age_group": team.age_group,
        "gender": team.gender,
        "gender_label": team.get_gender_display() if team.gender else "",
        "league": team.league,
        "department": team.department_id,
        "season_start": team.season_start,
        "season_end": team.season_end,
        "birth_year_from": team.birth_year_from,
        "birth_year_to": team.birth_year_to,
        "previous": team.previous_id,
        "matches_public": team.matches_public,
        "ask_days": team.ask_days,
        "min_players": team.min_players,
        "match_minutes": team.match_minutes,
        "pass_kind": team.pass_kind_id,
        # Zählweise (gewählt und wirksam nach Sportart) und Webseite
        "score_mode": team.score_mode,
        "score_mode_effective": _score_mode(team),
        "website": team.website,
        "player_vote": team.player_vote,
        # Halle oder Platz der Heimspiele (Buchung je Heimspiel, Modul „Belegung“)
        "home_venue": team.home_venue_id,
        # Kalenderlink nie zurückgeben (kann einen Zugang enthalten), nur ob einer da ist
        "feed": {
            "set": bool(team.feed_url),
            "portal": team.feed_portal,
            "synced_at": team.feed_synced_at,
            "error": team.feed_error,
        },
        "players_count": players,
        "coaches": sorted(coaches, key=str.lower),
        "training_groups": list(team.trainings.values_list("group_id", flat=True)),
        "version": team.version,
    }
    if detail:
        data["members"] = member_rows(team)
        data["trainings"] = trainings(team)
    return data


def seasons(org) -> list[dict]:
    rows = (
        Team.objects.filter(organization=org)
        .values_list("season_start", "season_end")
        .distinct()
        .order_by("-season_start", "-season_end")
    )
    return [{"start": s, "end": e} for s, e in rows]


def current_season(org) -> tuple[datetime.date, datetime.date] | None:
    """Die Saison, die heute läuft, sonst die nächste, sonst die letzte."""
    rows = [(r["start"], r["end"]) for r in seasons(org)]
    if not rows:
        return None
    day = today()
    running = [r for r in rows if r[0] <= day <= r[1]]
    if running:
        return running[0]
    coming = sorted(r for r in rows if r[0] > day)
    return coming[0] if coming else rows[0]


# --- Saisonwechsel ---


def _shift(day: datetime.date, years: int = 1) -> datetime.date:
    try:
        return day.replace(year=day.year + years)
    except ValueError:  # 29. Februar
        return day.replace(year=day.year + years, day=28)


@transaction.atomic
def next_season(org, user, data) -> list[Team]:
    """Neue Mannschaften für die nächste Saison aus den gewählten Mannschaften.

    ``players``: ``keep`` (Kader übernehmen), ``birth_year`` (Spieler aller gewählten
    Mannschaften nach den um ein Jahr verschobenen Jahrgängen zuordnen; Mannschaften ohne
    Jahrgänge behalten ihren Kader) oder ``none``. Trainer und Betreuer kommen immer mit.
    """
    ids = [int(x) for x in data.get("teams") or [] if str(x).isdigit()]
    found = {
        t.pk: t
        for t in Team.objects.filter(organization=org, pk__in=ids).prefetch_related("trainings")
    }
    source = [found[pk] for pk in dict.fromkeys(ids) if pk in found]
    if not source or len(source) != len(set(ids)):
        raise ValidationError({"teams": _("Bitte Mannschaften auswählen.")})
    mode = str(data.get("players") or "keep")
    if mode not in ("keep", "birth_year", "none"):
        raise ValidationError({"players": _("Unbekannte Auswahl.")})
    start = parse_day(data["season_start"], "season_start") if data.get("season_start") else None
    end = parse_day(data["season_end"], "season_end") if data.get("season_end") else None
    current = set(candidates(org).values_list("pk", flat=True))
    created: list[Team] = []
    pool: dict[int, TeamMember] = {}
    for old in source:
        new = Team(
            organization=org,
            department=old.department,
            name=old.name,
            short_name=old.short_name,
            sport=old.sport,
            age_group=old.age_group,
            gender=old.gender,
            league=old.league,
            matches_public=old.matches_public,
            score_mode=old.score_mode,
            website=old.website,
            player_vote=old.player_vote,
            ask_days=old.ask_days,
            min_players=old.min_players,
            match_minutes=old.match_minutes,
            pass_kind_id=old.pass_kind_id,
            season_start=start or _shift(old.season_start),
            season_end=end or _shift(old.season_end),
            birth_year_from=old.birth_year_from + 1 if old.birth_year_from else None,
            birth_year_to=old.birth_year_to + 1 if old.birth_year_to else None,
            previous=old,
            position=old.position,
            created_by=user,
        )
        _check(new)
        new.save()
        for row in old.members.select_related("membership__person", "employment"):
            if row.employment_id:
                # Mitarbeitende kommen mit, wenn sie am Saisonbeginn noch beschäftigt sind
                if row.employment.is_active_on(new.season_start):
                    TeamMember.objects.create(
                        organization=org, team=new, employment=row.employment, role=row.role
                    )
                continue
            if row.membership_id not in current:
                continue
            keep = row.role in STAFF or mode == "keep"
            if mode == "birth_year" and row.role == TeamMember.Role.PLAYER:
                if new.birth_year_from or new.birth_year_to:
                    pool.setdefault(row.membership_id, row)
                    continue
                keep = True
            if keep:
                TeamMember.objects.create(
                    organization=org,
                    team=new,
                    membership_id=row.membership_id,
                    role=row.role,
                    number=row.number,
                    position=row.position,
                )
        TeamTraining.objects.bulk_create(
            TeamTraining(organization=org, team=new, group_id=t.group_id)
            for t in old.trainings.all()
        )
        record(org, user, "create", new, {"Mannschaft": [None, f"{new.name} (aus {old.pk})"]})
        created.append(new)
    if pool:
        _by_birth_year(org, created, pool)
    return created


def _fits(team: Team, year: int | None) -> bool:
    if year is None or not (team.birth_year_from or team.birth_year_to):
        return False
    return (team.birth_year_from or 0) <= year <= (team.birth_year_to or 9999)


def _gender_fits(team: Team, membership) -> bool:
    if team.gender in ("", Team.Gender.MIXED):
        return True
    gender = membership.person.gender
    want = {Team.Gender.MALE: Gender.MALE, Team.Gender.FEMALE: Gender.FEMALE}[team.gender]
    return not gender or gender == want


def _by_birth_year(org, created: list[Team], pool: dict[int, TeamMember]) -> None:
    """Spieler in die neue Mannschaft ihres Jahrgangs; bei mehreren passenden in die mit dem
    gleichen Vorgänger-Kader, sonst in die erste. Wer nirgends passt, bleibt draußen."""
    for membership_id, row in pool.items():
        birth = row.membership.person.birth_date
        fitting = [
            t
            for t in created
            if _fits(t, birth.year if birth else None) and _gender_fits(t, row.membership)
        ]
        if not fitting:
            continue
        same = [t for t in fitting if t.previous_id == row.team_id]
        target = (same or fitting)[0]
        if target.members.filter(membership_id=membership_id).exists():
            continue
        TeamMember.objects.create(
            organization=org,
            team=target,
            membership_id=membership_id,
            role=TeamMember.Role.PLAYER,
            number=row.number if target.previous_id == row.team_id else "",
            position=row.position,
        )


# --- Mitgliederbereich ---


def teams_of(membership_ids, *, current_only: bool = True):
    """Mannschaften mit diesen Mitgliedschaften im Kader (laufende und kommende Saison)."""
    qs = Team.objects.filter(members__membership_id__in=list(membership_ids)).distinct()
    if current_only:
        qs = qs.filter(season_end__gte=today())
    return qs.order_by("season_start", "position", "name", "pk")


def teams_led(access, *, current_only: bool = True):
    """Mannschaften des Zugangs: Mitglied im Kader oder Mitarbeitende als Trainer/Betreuer."""
    if access.membership_id is not None:
        return teams_of([access.membership_id], current_only=current_only)
    qs = Team.objects.filter(pk__in=TeamMember.objects.filter(leads.holder(access)).values("team"))
    if current_only:
        qs = qs.filter(season_end__gte=today())
    return qs.order_by("season_start", "position", "name", "pk")


def is_staff(team: Team, access) -> bool:
    """Führt der Zugang die Mannschaft (Trainer, Co-Trainer, Betreuer)?"""
    return team.members.filter(leads.holder(access), role__in=STAFF).exists()


def led_by(employment, day: datetime.date) -> list[str]:
    """Mannschaften, die eine Beschäftigung nach dem Tag noch trainiert oder betreut."""
    names = TeamMember.objects.filter(employment=employment, team__season_end__gt=day)
    return [
        _("Mannschaft „{name}“").format(name=n) for n in names.values_list("team__name", flat=True)
    ]


def register_leads() -> None:
    leads.register(led_by)
