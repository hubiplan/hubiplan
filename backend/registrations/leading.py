"""Kursleitung (docs/kurse.md): eigene Kurse mit Teilnehmenden und Anwesenheit.

Wer als Leitung eines Kurses eingetragen ist, Mitglied oder Mitarbeitende, führt dessen
Anwesenheit ohne eigene Rolle. Preise, Rechnungen, Gesundheitsangaben und Kontaktdaten der
Anmeldung sieht die Leitung nicht.

- Mitglieder: ``/api/portal/<Zugang>/courses/…``
- Mitarbeitende: ``/api/leading/<Beschäftigung>/courses/…``
- Verwaltung: Leitung eintragen über ``…/events/<id>/registration/course/leaders/``
"""

from __future__ import annotations

import datetime

from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext as _
from rest_framework import serializers
from rest_framework.exceptions import ValidationError

from access import leads
from audit.log import record
from members.listing import member_queryset
from members.personsearch import filter_names, ordered

from . import course
from .models import CourseLeader, RegistrationSetup

MAX_LEADERS = 20
# So lange nach dem letzten Kurstag lässt sich Anwesenheit nachtragen
AFTER_DAYS = 30


class CourseDayIn(serializers.Serializer):
    day = serializers.DateField()
    present = serializers.ListField(child=serializers.IntegerField(), max_length=2000)


def _member_name(membership) -> str:
    person = membership.person
    return f"{person.first_name} {person.last_name}".strip()


def save_day(org, user, setup: RegistrationSetup, data) -> None:
    """Anwesenheit eines Kurstags setzen und festhalten (Verwaltung und Kursleitung)."""
    ser = CourseDayIn(data=data)
    ser.is_valid(raise_exception=True)
    v = ser.validated_data
    with transaction.atomic():
        try:
            count = course.set_day(setup, v["day"], v["present"])
        except DjangoValidationError as exc:
            raise serializers.ValidationError(exc.message_dict) from exc
        record(
            org,
            user,
            "update",
            setup.event,
            {_("Anwesenheit {day}").format(day=v["day"].isoformat()): [None, count]},
        )


# --- Verwaltung: wer den Kurs leitet ---


def leader_data(setup: RegistrationSetup) -> dict:
    rows = list(setup.leaders.select_related("membership__person", "employment"))
    return {
        "leaders": [
            {"membership": r.membership_id, "name": _member_name(r.membership)}
            for r in rows
            if r.membership_id
        ],
        "staff_leaders": [
            {
                "employment": r.employment_id,
                "name": r.employment.name,
                "activity": r.employment.activity,
                "active": r.employment.is_active,
            }
            for r in rows
            if r.employment_id
        ],
    }


def current_members(org):
    """Aktuelle Mitglieder der Einheit, die einen Kurs leiten können."""
    return member_queryset(org).filter(is_current=True, purged_at__isnull=True)


def find_members(setup: RegistrationSetup, term: str) -> list[dict]:
    term = term.strip()
    if len(term) < 2:
        return []
    rows = filter_names(current_members(setup.organization), term).select_related("person")
    return [{"membership": m.pk, "name": _member_name(m)} for m in ordered(rows, limit=10)]


def _ids(data, key: str) -> set[int]:
    raw = data.get(key) or []
    if (
        not isinstance(raw, list)
        or len(raw) > MAX_LEADERS
        or not all(str(x).isdigit() for x in raw)
    ):
        raise ValidationError({key: _("Bitte höchstens 20 Personen wählen.")})
    return {int(x) for x in raw}


@transaction.atomic
def set_leaders(setup: RegistrationSetup, data, user) -> None:
    """Leitung ersetzen. Wer schon eingetragen ist, darf bleiben, auch nach dem Austritt oder
    dem Ende der Beschäftigung; neu wählbar sind nur aktuelle Personen."""
    org = setup.organization
    members, staff = _ids(data, "members"), _ids(data, "staff")
    have_m = set(
        setup.leaders.filter(membership__isnull=False).values_list("membership_id", flat=True)
    )
    have_s = set(
        setup.leaders.filter(employment__isnull=False).values_list("employment_id", flat=True)
    )
    new_m = list(current_members(org).filter(pk__in=members - have_m).select_related("person"))
    if len(new_m) != len(members - have_m):
        raise ValidationError({"members": _("Bitte ein aktuelles Mitglied wählen.")})
    new_s = [leads.require(org, pk) for pk in sorted(staff - have_s)]
    before = leader_data(setup)
    setup.leaders.filter(membership__isnull=False).exclude(membership_id__in=members).delete()
    setup.leaders.filter(employment__isnull=False).exclude(employment_id__in=staff).delete()
    CourseLeader.objects.bulk_create(
        [
            *(CourseLeader(organization=org, setup=setup, membership=m) for m in new_m),
            *(CourseLeader(organization=org, setup=setup, employment=e) for e in new_s),
        ]
    )
    if members != have_m or staff != have_s:
        after = leader_data(setup)

        def names(d) -> str:
            return ", ".join(r["name"] for r in [*d["leaders"], *d["staff_leaders"]])

        record(org, user, "update", setup.event, {"Kursleitung": [names(before), names(after)]})


# --- Kursleitung ---


def led_setups(access) -> list[RegistrationSetup]:
    """Laufende Kurse des Zugangs, der nächste zuerst."""
    since = timezone.now() - datetime.timedelta(days=AFTER_DAYS)
    rows = RegistrationSetup.objects.filter(
        organization=access.organization,
        pk__in=CourseLeader.objects.filter(leads.holder(access)).values("setup_id"),
    ).select_related("event", "organization")
    found = [s for s in rows if course.is_course(s) and course.last_moment(s.event) >= since]
    return sorted(found, key=lambda s: (s.event.starts_at, s.pk))


def course_row(setup: RegistrationSetup) -> dict:
    today = timezone.localdate()
    days = course.days(setup.event)
    return {
        "event": setup.event_id,
        "title": setup.event.title,
        "location": setup.event.location,
        "next_day": next((d.isoformat() for d in days if d >= today), None),
        "days": len(days),
    }


def lead_data(setup: RegistrationSetup) -> dict:
    """Kurs ohne Anmeldenummer und Tarif: Die Leitung braucht nur Namen und Anwesenheit."""
    data = course.data(setup)
    data["participants"] = [
        {k: p[k] for k in ("id", "name", "attended", "count")} for p in data["participants"]
    ]
    return {**course_row(setup), **data, "can_edit": True}


def led_by(employment, day: datetime.date) -> list[str]:
    """Kurse, die eine Beschäftigung nach dem Tag noch leitet."""
    rows = CourseLeader.objects.filter(employment=employment).select_related("setup__event")
    return [
        _("Kurs „{name}“").format(name=r.setup.event.title)
        for r in rows
        if timezone.localdate(course.last_moment(r.setup.event)) > day
    ]


def register_leads() -> None:
    leads.register(led_by)
