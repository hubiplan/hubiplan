"""Fachlogik der Helferdienste: Personen suchen, Einteilungen prüfen, Schichten zählen."""

from __future__ import annotations

import datetime

from django.utils import timezone
from django.utils.translation import gettext as _

from access import leads as staff_leads
from access.leads import holder

from .models import HelperPlan, Shift, ShiftAssignment, ShiftQuota


def person_name(membership) -> str:
    person = membership.person
    return f"{person.first_name} {person.last_name}".strip()


def members(scope):
    """Aktuelle Mitglieder, die eingeteilt werden können (in einer Untereinheit nur deren)."""
    from circulars.recipients import club_base
    from members.models import Membership
    from organizations.models import Department

    if scope.org.type != "club":
        return Membership.objects.none()
    department = Department.objects.get(pk=scope.department_id) if scope.department_id else None
    return club_base(scope.org, department)


def age_on(birth_date: datetime.date | None, day: datetime.date) -> int | None:
    if birth_date is None:
        return None
    return day.year - birth_date.year - ((day.month, day.day) < (birth_date.month, birth_date.day))


def staff_overlapping(shift: Shift, employment_id: int):
    """Andere Schichten derselben Beschäftigung, die sich zeitlich überschneiden."""
    return (
        active(
            ShiftAssignment.objects.filter(
                organization_id=shift.organization_id,
                employment_id=employment_id,
                shift__starts_at__lt=shift.ends_at,
                shift__ends_at__gt=shift.starts_at,
            )
        )
        .exclude(shift__duty__plan__status=HelperPlan.Status.CLOSED)
        .exclude(shift_id=shift.pk)
        .select_related("shift__duty")
    )


def staff_warnings(shift: Shift, employment_id: int) -> list[dict]:
    """Hinweise bei Mitarbeitenden: nur Überschneidungen (Alter und Qualifikationen führt
    HUBIplan nur für Mitglieder)."""
    return [
        {
            "code": "overlap",
            "text": _("Überschneidet sich mit {shift}.").format(shift=shift_label(o.shift)),
        }
        for o in staff_overlapping(shift, employment_id)
    ]


def active(qs):
    return qs.filter(status=ShiftAssignment.Status.ACTIVE)


def taken(shift: Shift) -> int:
    return active(shift.assignments).count()


def filled(quota: ShiftQuota) -> int:
    # Zählt auch vorab geladene Einteilungen, ohne neue Abfrage
    return sum(1 for a in quota.assignments.all() if a.status == ShiftAssignment.Status.ACTIVE)


def reserved(shift: Shift) -> int:
    """Noch nicht gefüllte Plätze in Kontingenten der Untereinheiten."""
    return sum(max(q.count - filled(q), 0) for q in shift.quotas.all())


def free(shift: Shift) -> int:
    """Plätze, die ohne Kontingent noch frei sind."""
    return shift.needed - taken(shift) - reserved(shift)


def overlapping(shift: Shift, membership_id: int, *, exclude: int | None = None):
    """Andere Schichten derselben Person, die sich zeitlich überschneiden (alle Pläne)."""
    qs = active(
        ShiftAssignment.objects.filter(
            organization_id=shift.organization_id,
            membership_id=membership_id,
            shift__starts_at__lt=shift.ends_at,
            shift__ends_at__gt=shift.starts_at,
        )
    ).exclude(shift__duty__plan__status=HelperPlan.Status.CLOSED)
    if exclude:
        qs = qs.exclude(pk=exclude)
    return qs.select_related("shift__duty")


def shift_label(shift: Shift) -> str:
    start = timezone.localtime(shift.starts_at)
    end = timezone.localtime(shift.ends_at)
    return f"{shift.duty.name} {start:%d.%m. %H:%M}–{end:%H:%M}"


def qualification_problem(shift: Shift, membership, *, own: bool = False) -> dict | None:
    """Fehlt die Voraussetzung des Dienstes (Modul Qualifikationen) oder läuft sie vorher ab?"""
    from qualifications import services as qualifications

    kind = shift.duty.qualification
    if kind is None or not qualifications.module_on(shift.duty.plan.organization):
        return None
    day = timezone.localtime(shift.ends_at).date()
    return qualifications.problem(shift.organization_id, membership.person_id, kind, day, own=own)


def warnings(
    shift: Shift, membership=None, quota: ShiftQuota | None = None, *, own: bool = False
) -> list[dict]:
    """Hinweise vor einer Einteilung: Schicht oder Kontingent voll, Überschneidung, Alter,
    fehlende Qualifikation. ``own``: das Mitglied trägt sich selbst ein."""
    found = []
    if quota is not None:
        if filled(quota) >= quota.count:
            found.append({"code": "full", "text": _("Das Kontingent ist schon voll.")})
    elif free(shift) <= 0:
        found.append({"code": "full", "text": _("Die Schicht ist schon voll besetzt.")})
    if membership is None:
        return found
    for other in overlapping(shift, membership.pk):
        if other.shift_id == shift.pk:
            continue
        found.append(
            {
                "code": "overlap",
                "text": _("Überschneidet sich mit {shift}.").format(shift=shift_label(other.shift)),
            }
        )
    min_age = shift.duty.min_age
    if min_age:
        age = age_on(membership.person.birth_date, timezone.localtime(shift.starts_at).date())
        if age is None or age < min_age:
            found.append(
                {
                    "code": "age",
                    "text": _("Für diesen Dienst gilt ein Mindestalter von {age} Jahren.").format(
                        age=min_age
                    ),
                }
            )
    missing = qualification_problem(shift, membership, own=own)
    if missing:
        found.append(missing)
    return found


def parse_quick(text: str, day: datetime.date) -> list[tuple[datetime.datetime, datetime.datetime]]:
    """Schnelleingabe „14-18, 18-22, 22-02“: Zeitfenster am Tag, über Mitternacht weiter."""
    tz = timezone.get_current_timezone()
    slots = []
    for part in text.replace(";", ",").split(","):
        part = part.strip()
        if not part:
            continue
        try:
            a, b = (p.strip() for p in part.replace("–", "-").split("-", 1))
            start = _time(a)
            end = _time(b)
        except ValueError as exc:
            raise ValueError(part) from exc
        begin = datetime.datetime.combine(day, start, tz)
        finish = datetime.datetime.combine(day, end, tz)
        if finish <= begin:
            finish += datetime.timedelta(days=1)
        slots.append((begin, finish))
    return slots


def _time(value: str) -> datetime.time:
    value = value.lower().removesuffix("uhr").strip()
    if ":" in value:
        h, m = value.split(":", 1)
    else:
        h, m = value, "0"
    hour, minute = int(h), int(m)
    if hour == 24 and minute == 0:
        hour = 0
    return datetime.time(hour, minute)


def copy_plan(scope, user, source: HelperPlan, title: str, event, days: int) -> HelperPlan:
    """Plan mit Diensten, Schichten und Kontingenten kopieren, Zeiten um Tage verschoben."""
    from audit.log import diff, record, snapshot

    shift = datetime.timedelta(days=days)
    plan = HelperPlan.objects.create(
        organization=scope.org,
        department_id=scope.department_id,
        title=title,
        event=event,
        signup=source.signup,
        cancel_days=source.cancel_days,
        max_shifts=source.max_shifts,
        show_names=source.show_names,
        remind_days=source.remind_days,
        note=source.note,
        created_by=user,
    )
    for duty in source.duties.prefetch_related("shifts__quotas"):
        old_shifts = list(duty.shifts.all())
        duty.pk = None
        duty.plan = plan
        duty.save()
        for old in old_shifts:
            quotas = list(old.quotas.all())
            new = Shift.objects.create(
                organization=scope.org,
                duty=duty,
                starts_at=old.starts_at + shift,
                ends_at=old.ends_at + shift,
                needed=old.needed,
                note=old.note,
            )
            for q in quotas:
                if q.department.is_active:
                    ShiftQuota.objects.create(
                        organization=scope.org,
                        shift=new,
                        department_id=q.department_id,
                        count=q.count,
                    )
    record(scope.org, user, "create", plan, diff({}, snapshot(plan)))
    return plan


def set_quota(org, user, shift: Shift, unit, quota: ShiftQuota | None, count: int) -> None:
    """Kontingent einer Untereinheit an einer Schicht setzen; 0 entfernt es."""
    from audit.log import record

    before = quota.count if quota else None
    if count == 0:
        if quota:
            quota.delete()
    elif quota:
        quota.count = count
        quota.save(update_fields=["count"])
    else:
        ShiftQuota.objects.create(organization=org, shift=shift, department=unit, count=count)
    record(
        org,
        user,
        "update",
        shift.duty.plan,
        {
            _("Kontingent {unit} · {shift}").format(unit=unit.name, shift=shift_label(shift)): [
                before,
                count or None,
            ]
        },
    )


def mine_data(access, org) -> list[dict]:
    """Eigene Dienste des Zugangs (Mitglied oder Mitarbeitende) in Plänen, die gelten."""
    rows = (
        ShiftAssignment.objects.filter(
            holder(access),
            organization=org,
            status=ShiftAssignment.Status.ACTIVE,
            shift__ends_at__gte=timezone.now() - datetime.timedelta(days=1),
        )
        .select_related("shift__duty__plan")
        .order_by("shift__starts_at")
    )
    return [
        {
            "id": a.pk,
            "plan": a.shift.duty.plan.title,
            "duty": a.shift.duty.name,
            "location": a.shift.duty.location,
            "starts_at": a.shift.starts_at,
            "ends_at": a.shift.ends_at,
        }
        for a in rows
        if a.shift.duty.plan.status != HelperPlan.Status.DRAFT
    ]


def _shifts_after(employment, day: datetime.date):
    return ShiftAssignment.objects.filter(
        employment=employment,
        status=ShiftAssignment.Status.ACTIVE,
        shift__starts_at__date__gt=day,
    )


def led_by(employment, day: datetime.date) -> list[str]:
    """Helferschichten einer Beschäftigung nach dem Tag."""
    count = _shifts_after(employment, day).count()
    return [_("Helferschichten: {n}").format(n=count)] if count else []


def close_after(employment, day: datetime.date) -> None:
    """Schichten nach dem Ende werden wieder frei."""
    _shifts_after(employment, day).update(status=ShiftAssignment.Status.CANCELLED)


def register_leads() -> None:
    staff_leads.register(led_by, close_after)
