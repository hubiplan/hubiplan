"""Trainingsgruppen über eine Saison und Übungsleiterstunden (Lückenliste 06.12.2026, Punkt 3).

- Eine Gruppe trainiert wöchentlich am selben Tag zur selben Zeit (z. B. Jugend dienstags
  18–19:30 Uhr) von Saisonbeginn bis Saisonende. Zu ihr gehören Teilnehmer und Übungsleiter.
- „Termine erzeugen“ legt für einen Zeitraum je Woche ein Training an (ohne Doppelte); die
  Übungsleiter der Gruppe stehen dann als Leitung am Training. Fällt ein Termin aus, bleibt er
  sichtbar, zählt aber weder in der Auswertung noch bei den Stunden.
- Übungsleiterstunden: je Person die geleiteten Trainings im Zeitraum mit Dauer und, wenn die
  Gruppe einen Stundensatz hat, dem Betrag. Dazu der Übungsleiterfreibetrag des Jahres (§ 3
  Nr. 26 EStG) als Richtwert; ausgezahlt und gezählt wird in der Kasse
  (``finance.allowances``).
"""

from __future__ import annotations

import datetime
from decimal import Decimal, InvalidOperation

from django.utils.translation import gettext as _
from rest_framework.exceptions import APIException, ValidationError

from access import leads
from audit.log import diff, record, snapshot
from circulars.recipients import club_base
from finance.allowances import TRAINER, limits
from members.models import Membership
from members.personsearch import ordered

from .models import GroupMember, Kind, SessionLeader, TrainingGroup, TrainingSession
from .services import _clean_date, _clean_time, _text, duration_hours, holder_name, person_name

# Höchstens so viele Termine auf einmal erzeugen (gut zwei Saisons)
MAX_GENERATE = 120
# Eine Saison dauert höchstens so viele Tage
MAX_SEASON_DAYS = 2 * 366


def clean_group(data, *, partial=False) -> dict:
    out: dict = {}
    if not partial or "name" in data:
        out["name"] = _text(data, "name", 200)
        if not out["name"]:
            raise ValidationError({"name": _("Bitte eine Bezeichnung angeben.")})
    for key, limit in (("description", 500), ("location", 200)):
        if key in data:
            out[key] = _text(data, key, limit)
    if "kind" in data:
        kind = str(data.get("kind") or "")
        if kind not in Kind.values:
            raise ValidationError({"kind": _("Unbekannte Art.")})
        out["kind"] = kind
    if not partial or "weekday" in data:
        try:
            weekday = int(data.get("weekday"))
        except (TypeError, ValueError):
            weekday = -1
        if not 0 <= weekday <= 6:
            raise ValidationError({"weekday": _("Bitte einen Wochentag wählen.")})
        out["weekday"] = weekday
    for key in ("starts_at", "ends_at"):
        if not partial or key in data:
            value = _clean_time(data.get(key), key)
            if value is None:
                raise ValidationError({key: _("Bitte eine Uhrzeit wie 19:30 angeben.")})
            out[key] = value
    for key in ("season_start", "season_end"):
        if not partial or key in data:
            out[key] = _clean_date(data.get(key), key)
    if "hourly_rate" in data:
        out["hourly_rate"] = _rate(data.get("hourly_rate"))
    return out


def _rate(raw) -> Decimal | None:
    if raw in (None, ""):
        return None
    try:
        value = Decimal(str(raw).replace(",", ".")).quantize(Decimal("0.01"))
    except InvalidOperation:
        raise ValidationError({"hourly_rate": _("Bitte einen Betrag angeben.")}) from None
    if not Decimal("0") <= value <= Decimal("999.99"):
        raise ValidationError({"hourly_rate": _("Bitte einen Betrag bis 999,99 € angeben.")})
    return value


def _check(group: TrainingGroup) -> None:
    if group.ends_at <= group.starts_at:
        raise ValidationError({"ends_at": _("Das Ende liegt vor dem Beginn.")})
    if group.season_end < group.season_start:
        raise ValidationError({"season_end": _("Das Saisonende liegt vor dem Beginn.")})
    if (group.season_end - group.season_start).days > MAX_SEASON_DAYS:
        raise ValidationError({"season_end": _("Eine Saison dauert höchstens zwei Jahre.")})


def _hours(group: TrainingGroup) -> float:
    start = datetime.datetime.combine(group.season_start, group.starts_at)
    end = datetime.datetime.combine(group.season_start, group.ends_at)
    return round((end - start).total_seconds() / 3600, 2)


def member_rows(group: TrainingGroup) -> list[dict]:
    rows = list(group.members.filter(membership__isnull=False))
    by_id = {r.membership_id: r for r in rows}
    out = []
    for m in ordered(Membership.objects.filter(pk__in=by_id).select_related("person")):
        out.append({"membership": m.pk, "name": person_name(m), "role": by_id[m.pk].role})
    return out


def staff_rows(group: TrainingGroup) -> list[dict]:
    """Mitarbeitende als Übungsleitung der Gruppe."""
    rows = group.members.filter(employment__isnull=False).select_related("employment")
    return sorted(
        (
            {
                "employment": r.employment_id,
                "name": r.employment.name,
                "activity": r.employment.activity,
                "active": r.employment.is_active,
            }
            for r in rows
        ),
        key=lambda r: r["name"].casefold(),
    )


def group_data(group: TrainingGroup, *, detail: bool = False) -> dict:
    leaders = group.members.filter(role=GroupMember.Role.LEADER).count()
    data = {
        "id": group.pk,
        "department": group.department_id,
        "name": group.name,
        "description": group.description,
        "kind": group.kind,
        "kind_label": group.get_kind_display(),
        "weekday": group.weekday,
        "starts_at": group.starts_at.strftime("%H:%M"),
        "ends_at": group.ends_at.strftime("%H:%M"),
        "hours": _hours(group),
        "location": group.location,
        "season_start": group.season_start,
        "season_end": group.season_end,
        "hourly_rate": None if group.hourly_rate is None else str(group.hourly_rate),
        "members_count": group.members.count() - leaders,
        "leaders_count": leaders,
        "sessions_count": group.sessions.count(),
        "version": group.version,
    }
    if detail:
        data["members"] = member_rows(group)
        data["staff_leaders"] = staff_rows(group)
    return data


def create_group(org, department, user, data) -> TrainingGroup:
    group = TrainingGroup(
        organization=org, department=department, created_by=user, **clean_group(data)
    )
    _check(group)
    group.save()
    record(org, user, "create", group, diff({}, snapshot(group)))
    return group


def update_group(group: TrainingGroup, user, data) -> TrainingGroup:
    version = data.get("version")
    if version is not None and str(version) != str(group.version):
        exc = APIException(_("Die Gruppe wurde inzwischen geändert. Bitte neu laden."))
        exc.status_code = 409
        raise exc
    before = snapshot(group)
    for key, value in clean_group(data, partial=True).items():
        setattr(group, key, value)
    _check(group)
    group.version += 1
    group.save()
    changes = diff(before, snapshot(group))
    if changes:
        record(group.organization, user, "update", group, changes)
    return group


def candidates(group: TrainingGroup):
    """Wer in die Gruppe kann: aktuelle Mitglieder der Einheit und wer schon dabei ist."""
    department = group.department if group.department_id else None
    base = club_base(group.organization, department)
    ids = set(base.values_list("pk", flat=True)) | set(
        group.members.filter(membership__isnull=False).values_list("membership_id", flat=True)
    )
    return Membership.objects.filter(pk__in=ids, organization=group.organization)


def candidate_rows(group: TrainingGroup) -> list[dict]:
    return [
        {"membership": m.pk, "name": person_name(m)}
        for m in ordered(candidates(group).select_related("person"))
    ]


def set_member(group: TrainingGroup, raw, role: str, user) -> None:
    """Mitglied aufnehmen, Rolle ändern oder (``role`` leer) austragen."""
    try:
        pk = int(raw)
    except (TypeError, ValueError):
        raise ValidationError({"membership": _("Bitte ein Mitglied wählen.")}) from None
    membership = candidates(group).filter(pk=pk).first()
    if membership is None:
        raise ValidationError({"membership": _("Dieses Mitglied gehört nicht zu dieser Einheit.")})
    row = group.members.filter(membership=membership).first()
    if not role:
        if row is not None:
            row.delete()
            record(group.organization, user, "update", group, {"Gruppe": [str(pk), None]})
        return
    if role not in GroupMember.Role.values:
        raise ValidationError({"role": _("Unbekannte Rolle.")})
    if row is None:
        GroupMember.objects.create(
            organization=group.organization, group=group, membership=membership, role=role
        )
    elif row.role != role:
        row.role = role
        row.save(update_fields=["role"])
    record(group.organization, user, "update", group, {"Gruppe": [None, f"{pk}:{role}"]})


def set_staff(group: TrainingGroup, raw, role: str, user) -> None:
    """Mitarbeitende als Übungsleitung eintragen oder (``role`` leer) austragen."""
    row = group.members.filter(employment_id=raw if str(raw).isdigit() else 0).first()
    if not role:
        if row is not None:
            label = row.employment.name
            row.delete()
            record(group.organization, user, "update", group, {"Übungsleitung": [label, None]})
        return
    if role != GroupMember.Role.LEADER:
        raise ValidationError({"role": _("Mitarbeitende können eine Gruppe nur leiten.")})
    if row is not None:
        return
    employment = leads.require(group.organization, raw)
    GroupMember.objects.create(
        organization=group.organization, group=group, employment=employment, role=role
    )
    record(group.organization, user, "update", group, {"Übungsleitung": [None, employment.name]})


def _weekly(group: TrainingGroup, start: datetime.date, end: datetime.date):
    day = max(start, group.season_start)
    last = min(end, group.season_end)
    day += datetime.timedelta(days=(group.weekday - day.weekday()) % 7)
    while day <= last:
        yield day
        day += datetime.timedelta(days=7)


def generate(group: TrainingGroup, user, start: datetime.date, end: datetime.date) -> int:
    """Wöchentliche Trainings im Zeitraum anlegen; vorhandene Tage der Gruppe bleiben."""
    if end < start:
        raise ValidationError({"bis": _("Das Ende liegt vor dem Beginn.")})
    days = list(_weekly(group, start, end))
    if len(days) > MAX_GENERATE:
        raise ValidationError(
            {"bis": _("Höchstens {n} Termine auf einmal.").format(n=MAX_GENERATE)}
        )
    existing = set(group.sessions.values_list("date", flat=True))
    leaders = list(
        group.members.filter(role=GroupMember.Role.LEADER).select_related(
            "membership__person", "employment"
        )
    )
    leader_text = ", ".join(holder_name(r) for r in leaders)[:200]
    created = 0
    for day in days:
        if day in existing:
            continue
        session = TrainingSession.objects.create(
            organization=group.organization,
            department=group.department,
            group=group,
            date=day,
            starts_at=group.starts_at,
            ends_at=group.ends_at,
            title=group.name,
            kind=group.kind,
            location=group.location,
            leader=leader_text,
            created_by=user,
        )
        SessionLeader.objects.bulk_create(
            SessionLeader(
                organization=group.organization,
                session=session,
                membership_id=r.membership_id,
                employment_id=r.employment_id,
            )
            for r in leaders
            # Trainings nach dem Ende einer Beschäftigung haben diese Leitung nicht mehr
            if r.employment_id is None or r.employment.is_active_on(day)
        )
        created += 1
    if created:
        record(group.organization, user, "update", group, {"Termine erzeugt": [None, created]})
    return created


def leader_hours(org, department_id, start: datetime.date, end: datetime.date) -> dict:
    """Geleitete Trainings je Person im Zeitraum, mit Stunden und Betrag nach Stundensatz."""
    leads = (
        SessionLeader.objects.filter(
            session__organization=org,
            session__department_id=department_id,
            session__date__gte=start,
            session__date__lte=end,
            session__cancelled=False,
        )
        .select_related("session__group", "employment")
        .order_by("session__date", "pk")
    )
    per: dict[int, dict] = {}
    staff: dict[int, dict] = {}
    names: dict[int, str] = {}
    for lead in leads:
        session = lead.session
        hours = duration_hours(session) or 0.0
        rate = session.group.hourly_rate if session.group_id else None
        rows, key = (staff, lead.employment_id) if lead.employment_id else (per, lead.membership_id)
        if lead.employment_id:
            names[key] = lead.employment.name
        row = rows.setdefault(key, {"sessions": 0, "hours": 0.0, "amount": Decimal("0")})
        row["sessions"] += 1
        row["hours"] += hours
        if rate is not None:
            row["amount"] += (Decimal(str(hours)) * rate).quantize(Decimal("0.01"))
    members = Membership.objects.filter(pk__in=per, organization=org).select_related("person")

    def line(membership, employment, name, row) -> dict:
        return {
            "membership": membership,
            "employment": employment,
            "name": name,
            "sessions": row["sessions"],
            "hours": round(row["hours"], 2),
            "amount": str(row["amount"]),
        }

    people = sorted(
        [
            *(line(m.pk, None, person_name(m), per[m.pk]) for m in members),
            *(line(None, pk, names[pk], row) for pk, row in staff.items()),
        ],
        key=lambda r: r["name"].lower(),
    )
    return {
        "start": start,
        "end": end,
        "people": people,
        "total_hours": round(sum(r["hours"] for r in people), 2),
        "total_amount": str(sum((Decimal(r["amount"]) for r in people), Decimal("0"))),
        # Richtwert für eine Person und ein Kalenderjahr (über alle Auftraggeber zusammen)
        "trainer_limit": str(limits(end.year)[TRAINER]),
    }
