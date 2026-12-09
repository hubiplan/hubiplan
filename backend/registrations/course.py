"""Kurse: Anmeldung an einem Serientermin (Kursreihe mit mehreren Kurstagen).

Eine Anmeldung an einer Terminserie gilt für alle Termine der Serie, mit einem Preis und einer
Rechnung, auch für Gäste über das öffentliche Formular. Hier liegt, was ein Kurs zusätzlich
braucht:

- ``days``: die Kurstage (Termine der Serie ohne abgesagte, höchstens ``MAX_DAYS``),
- Anwesenheit je Kurstag (``Participant.attended``, Liste von ISO-Daten),
- ``present_count``: an wie vielen Kurstagen eine Person da war (für die Bescheinigung).

Eine Serie ohne Ende gilt als Kurs über ein Jahr ab dem ersten Termin.
"""

from __future__ import annotations

import datetime

from django.core.exceptions import ValidationError
from django.utils import timezone
from django.utils.translation import gettext

from core.i18n import date_text
from events.models import Event
from events.recurrence import occurrences

from .models import Participant, RegistrationSetup

MAX_DAYS = 200
# Serie ohne Ende: so weit reicht der Kurs
OPEN_END_DAYS = 366
# In Mails und auf der Seite höchstens so viele Kurstage nennen
LIST_DAYS = 30


def _today() -> datetime.date:
    return timezone.localdate()


def is_course(setup: RegistrationSetup) -> bool:
    return setup.event.is_series


def last_moment(event: Event) -> datetime.datetime:
    """Ende des letzten möglichen Kurstags (für Fristen wie die Löschung)."""
    if event.repeat_until:
        end = datetime.datetime.combine(event.repeat_until, datetime.time.max)
        return max(event.ends_at, timezone.make_aware(end))
    return event.ends_at + datetime.timedelta(days=OPEN_END_DAYS)


def days(event: Event) -> list[datetime.date]:
    """Kurstage der Serie in zeitlicher Folge, ohne abgesagte Termine."""
    if not event.is_series:
        return [timezone.localtime(event.starts_at).date()]
    found = occurrences(
        Event.objects.filter(pk=event.pk),
        event.starts_at,
        last_moment(event) + datetime.timedelta(1),
    )
    result: list[datetime.date] = []
    for occ in sorted(found, key=lambda o: o.starts_at):
        if occ.is_cancelled:
            continue
        day = timezone.localtime(occ.starts_at).date()
        if day not in result:
            result.append(day)
        if len(result) >= MAX_DAYS:
            break
    return result


def days_text(event: Event) -> str:
    """„12 Kurstage: 6. Jan. 2027, 13. Jan. 2027, …“ für Mail und Bescheinigung."""
    found = days(event)
    shown = ", ".join(date_text(d) for d in found[:LIST_DAYS])
    if len(found) > LIST_DAYS:
        shown += ", …"
    return gettext("{n} Kurstage: {days}").format(n=len(found), days=shown)


def present_count(participant: Participant, all_days: list[datetime.date]) -> int:
    valid = {d.isoformat() for d in all_days}
    return sum(1 for d in participant.attended or [] if d in valid)


def _active(setup: RegistrationSetup) -> list[Participant]:
    return list(
        Participant.objects.filter(
            registration__setup=setup,
            registration__status="registered",
            status=Participant.Status.ACTIVE,
        )
        .select_related("registration")
        .order_by("registration__created_at", "position", "pk")
    )


def data(setup: RegistrationSetup) -> dict:
    """Kursliste: Kurstage, Teilnehmende und ihre Anwesenheit."""
    all_days = days(setup.event)
    today = _today()
    rows = _active(setup)
    return {
        "course": is_course(setup),
        "date_today": today.isoformat(),
        "days": [d.isoformat() for d in all_days],
        # Vorschlag für die Auswahl: heute oder der letzte vergangene Kurstag
        "today": next(
            (d.isoformat() for d in reversed(all_days) if d <= today),
            all_days[0].isoformat() if all_days else None,
        ),
        "participants": [
            {
                "id": p.pk,
                "name": p.name,
                "registration": p.registration.display_number,
                "price_name": p.price_name,
                "member": p.membership_id is not None,
                "attended": sorted(p.attended or []),
                "count": present_count(p, all_days),
            }
            for p in rows
        ],
    }


def set_day(setup: RegistrationSetup, day: datetime.date, present: list[int]) -> int:
    """Anwesenheit eines Kurstags setzen: anwesend sind genau die genannten Personen.
    Antwort: Zahl der Anwesenden."""
    if day not in days(setup.event):
        raise ValidationError({"day": gettext("Dieser Tag gehört nicht zum Kurs.")})
    if day > _today():
        raise ValidationError({"day": gettext("Anwesenheit gibt es erst am Kurstag.")})
    wanted = set(present)
    rows = _active(setup)
    unknown = wanted - {p.pk for p in rows}
    if unknown:
        raise ValidationError({"present": gettext("Unbekannte Teilnehmende.")})
    key = day.isoformat()
    for p in rows:
        have = set(p.attended or [])
        new = have | {key} if p.pk in wanted else have - {key}
        if new != have:
            p.attended = sorted(new)
            p.save(update_fields=["attended"])
    return len(wanted)
