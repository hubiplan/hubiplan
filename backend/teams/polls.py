"""Verfügbarkeitsabfragen einer Mannschaft (docs/mannschaften.md, „Verfügbarkeit abfragen“).

Trainer oder Verwaltung fragen den Kader, an welchen Terminen er kann, bevor ein Spiel feststeht
(Turnier, Nachholspiel, Freundschaftsspiel). Jede Kaderperson antwortet je Möglichkeit mit
„kann“, „kann nicht“ oder „vielleicht“; Erziehungsberechtigte antworten über den Zugang des
Kindes, Trainer für andere. Aus einer Möglichkeit entsteht ein Spiel; die Antworten auf diese
Möglichkeit werden dabei zu Zu- und Absagen, und die Abfrage ist abgeschlossen.

Die Abfrage selbst geht beim Anlegen an den Kader (Push, sonst Mail), eine Erinnerung an alle
ohne Antwort höchstens alle zwölf Stunden auf Knopfdruck. Abfragen verschwinden 90 Tage nach der
letzten Möglichkeit (``purge_polls``).
"""

from __future__ import annotations

import datetime
import logging

from django.db import transaction
from django.utils import timezone, translation
from django.utils.translation import gettext as _
from django.utils.translation import gettext_noop
from rest_framework.exceptions import ValidationError

from audit.log import diff, record, snapshot
from core.i18n import org_language
from core.tenancy import rls_bypass

from . import matches, notify
from .models import (
    AvailabilityAnswer,
    AvailabilityOption,
    AvailabilityPoll,
    Match,
    MatchReply,
    Team,
    TeamMember,
)
from .services import person_name

logger = logging.getLogger(__name__)

MAX_OPTIONS = 10
# Höchstens so viele Abfragen mit Nachricht an den Kader je Mannschaft und Tag
# (Sicherheitsprüfung 15.12.2026, N-3)
MAX_SENT_PER_DAY = 5
REMIND_EVERY = datetime.timedelta(hours=12)
KEEP = datetime.timedelta(days=90)

ASK = "ask"
REMIND = "remind"
TITLES = {
    ASK: gettext_noop("Verfügbarkeit: an welchen Terminen kannst du?"),
    REMIND: gettext_noop("Erinnerung: bitte Verfügbarkeit angeben"),
}


# --- Eingaben ---


def _text(data, key: str, limit: int, *, required: bool = False) -> str:
    value = str(data.get(key) or "").strip()
    if len(value) > limit:
        raise ValidationError({key: _("Höchstens {n} Zeichen.").format(n=limit)})
    if required and not value:
        raise ValidationError({key: _("Bitte einen Titel angeben.")})
    return value


def _deadline(value) -> datetime.datetime | None:
    if value in (None, ""):
        return None
    moment = matches._moment(value, "deadline")
    if moment <= timezone.now():
        raise ValidationError({"deadline": _("Die Frist liegt in der Vergangenheit.")})
    return moment


def _options(raw, existing: dict[int, AvailabilityOption]) -> list[dict]:
    """Möglichkeiten als Liste ``[{id?, starts_at, label}]``; bekannte ``id`` bleiben erhalten
    (mit ihren Antworten). Neue Möglichkeiten müssen in der Zukunft liegen."""
    if not isinstance(raw, list) or not raw:
        raise ValidationError({"options": _("Bitte mindestens einen Termin angeben.")})
    if len(raw) > MAX_OPTIONS:
        raise ValidationError(
            {"options": _("Höchstens {n} Termine je Abfrage.").format(n=MAX_OPTIONS)}
        )
    now = timezone.now()
    rows, seen = [], set()
    for item in raw:
        if not isinstance(item, dict):
            raise ValidationError({"options": _("Unbekannte Angabe.")})
        start = matches._moment(item.get("starts_at"), "options")
        pk = item.get("id")
        known = existing.get(pk) if isinstance(pk, int) else None
        if known is None and start <= now:
            raise ValidationError({"options": _("Neue Termine müssen in der Zukunft liegen.")})
        if start in seen:
            raise ValidationError({"options": _("Jeder Termin nur einmal.")})
        seen.add(start)
        label = str(item.get("label") or "").strip()
        if len(label) > 60:
            raise ValidationError({"options": _("Höchstens {n} Zeichen.").format(n=60)})
        rows.append({"known": known, "starts_at": start, "label": label})
    return rows


def _set_options(poll: AvailabilityPoll, raw) -> None:
    existing = {o.pk: o for o in poll.options.all()}
    rows = _options(raw, existing)
    keep = {r["known"].pk for r in rows if r["known"] is not None}
    AvailabilityOption.objects.filter(poll=poll).exclude(pk__in=keep).delete()
    for r in rows:
        option = r["known"] or AvailabilityOption(organization=poll.organization, poll=poll)
        option.starts_at = r["starts_at"]
        option.label = r["label"]
        option.save()


# --- Zustand ---


def is_open(poll: AvailabilityPoll, now: datetime.datetime | None = None) -> bool:
    """Antworten möglich: nicht abgeschlossen, Frist nicht vorbei, ein Termin noch offen."""
    now = now or timezone.now()
    if poll.closed_at is not None:
        return False
    if poll.deadline is not None and poll.deadline <= now:
        return False
    return any(o.starts_at > now for o in poll.options.all())


def kader(team: Team):
    # Mitarbeitende (Trainer ohne Mitgliedschaft) fragen, antworten aber nicht
    return (
        team.members.filter(membership__isnull=False)
        .select_related("membership__person")
        .order_by("pk")
    )


def polls_of(team: Team, *, current: bool = True):
    rows = AvailabilityPoll.objects.filter(team=team).prefetch_related("options__answers")
    if current:
        rows = rows.filter(closed_at__isnull=True)
    return rows.order_by("-created_at", "-pk")


def poll_data(poll: AvailabilityPoll, *, staff: bool, membership_id: int | None = None) -> dict:
    """Eine Abfrage. ``staff``: Verwaltung oder Trainer sehen alle Antworten mit Namen und wer
    geantwortet hat; der Kader sieht die Zahlen je Termin und die eigenen Antworten."""
    options = list(poll.options.all())
    rows = list(kader(poll.team))
    players = {r.membership_id for r in rows if r.role == TeamMember.Role.PLAYER}
    answers: dict[int, dict[int, AvailabilityAnswer]] = {}
    for option in options:
        answers[option.pk] = {a.membership_id: a for a in option.answers.all()}
    answered = {m for by_member in answers.values() for m in by_member}
    data = {
        "id": poll.pk,
        "team": {"id": poll.team_id, "name": poll.team.name},
        "title": poll.title,
        "note": poll.note,
        "deadline": poll.deadline,
        "closed": poll.closed_at is not None,
        "open": is_open(poll),
        "match": poll.match_id,
        "sent_at": poll.sent_at,
        "reminded_at": poll.reminded_at,
        "version": poll.version,
        "created_at": poll.created_at,
        "players": len(players),
        "unanswered": len(players - answered),
        "options": [
            {
                "id": o.pk,
                "starts_at": matches._when(o.starts_at),
                "label": o.label,
                "yes": sum(1 for a in answers[o.pk].values() if a.answer == "yes"),
                "maybe": sum(1 for a in answers[o.pk].values() if a.answer == "maybe"),
                "no": sum(1 for a in answers[o.pk].values() if a.answer == "no"),
            }
            for o in options
        ],
    }
    if membership_id is not None:
        data["my_answers"] = {
            str(o.pk): answers[o.pk][membership_id].answer
            for o in options
            if membership_id in answers[o.pk]
        }
    if staff:
        data["can_remind"] = can_remind(poll)
        data["members"] = [
            {
                "membership": r.membership_id,
                "name": person_name(r.membership),
                "role": r.role,
                "answers": {
                    str(o.pk): {
                        "answer": answers[o.pk][r.membership_id].answer,
                        "by": answers[o.pk][r.membership_id].by,
                    }
                    for o in options
                    if r.membership_id in answers[o.pk]
                },
            }
            for r in rows
        ]
    return data


def choices() -> dict:
    """Auswahllisten der Abfragen, dazu die der Spiele (für „Spiel aus Termin anlegen“)."""
    return {
        **matches.choices(),
        "availability_answers": [
            {"value": v, "label": str(label)} for v, label in AvailabilityAnswer.Answer.choices
        ],
    }


# --- Anlegen, ändern, löschen ---


@transaction.atomic
def create_poll(team: Team, user, data) -> AvailabilityPoll:
    poll = AvailabilityPoll(
        organization=team.organization,
        team=team,
        title=_text(data, "title", 100, required=True),
        note=_text(data, "note", 500),
        deadline=_deadline(data.get("deadline")),
        created_by=user,
    )
    poll.save()
    _set_options(poll, data.get("options"))
    record(team.organization, user, "create", poll, {"Verfügbarkeitsabfrage": [None, poll.title]})
    if data.get("notify", True) is not False:
        # Die Mannschaft sperren: Gleichzeitige Anfragen zählen sonst alle denselben alten Stand
        Team.objects.select_for_update().get(pk=team.pk)
        since = timezone.now() - datetime.timedelta(days=1)
        sent = AvailabilityPoll.objects.filter(team=team, sent_at__gte=since).count()
        if sent >= MAX_SENT_PER_DAY:
            raise ValidationError(
                {
                    "detail": _(
                        "Heute ging schon mehrfach eine Abfrage an den Kader. Bitte die Abfrage "
                        "ohne Nachricht anlegen oder morgen verschicken."
                    )
                }
            )
        poll.sent_at = timezone.now()
        poll.save(update_fields=["sent_at"])
        later(poll, ASK)
    return poll


@transaction.atomic
def update_poll(poll: AvailabilityPoll, user, data) -> AvailabilityPoll:
    poll = AvailabilityPoll.objects.select_for_update().get(pk=poll.pk)
    if "version" in data and str(data["version"]) != str(poll.version):
        raise matches.Conflict()
    before = snapshot(poll)
    if "title" in data:
        poll.title = _text(data, "title", 100, required=True)
    if "note" in data:
        poll.note = _text(data, "note", 500)
    if "deadline" in data:
        poll.deadline = _deadline(data.get("deadline"))
    if "closed" in data:
        closed = bool(data.get("closed"))
        if closed and poll.closed_at is None:
            poll.closed_at = timezone.now()
        elif not closed:
            poll.closed_at = None
    if "options" in data:
        _set_options(poll, data.get("options"))
    poll.version += 1
    poll.save()
    changes = diff(before, snapshot(poll))
    if "options" in data:
        changes["Termine"] = [None, len(data.get("options") or [])]
    if changes:
        record(poll.organization, user, "update", poll, changes)
    return poll


@transaction.atomic
def delete_poll(poll: AvailabilityPoll, user) -> None:
    record(poll.organization, user, "delete", poll, {"Verfügbarkeitsabfrage": [poll.title, None]})
    poll.delete()


# --- Antworten ---


@transaction.atomic
def set_answers(poll: AvailabilityPoll, membership_id: int, raw, *, by: str) -> None:
    """``raw``: ``{<Termin>: "yes"|"no"|"maybe"|""}``; leer nimmt die Antwort zurück."""
    if not is_open(poll):
        raise ValidationError({"answers": _("Diese Abfrage nimmt keine Antworten mehr an.")})
    if not poll.team.members.filter(membership_id=membership_id).exists():
        raise ValidationError({"membership": _("Nur der Kader antwortet.")})
    if not isinstance(raw, dict) or not raw:
        raise ValidationError({"answers": _("Bitte für mindestens einen Termin antworten.")})
    options = {o.pk: o for o in poll.options.all()}
    now = timezone.now()
    valid = {v for v, _label in AvailabilityAnswer.Answer.choices}
    for key, value in raw.items():
        try:
            option = options[int(key)]
        except (KeyError, TypeError, ValueError):
            raise ValidationError({"answers": _("Unbekannter Termin.")}) from None
        if option.starts_at <= now:
            continue
        value = str(value or "")
        if value == "":
            AvailabilityAnswer.objects.filter(option=option, membership_id=membership_id).delete()
            continue
        if value not in valid:
            raise ValidationError({"answers": _("Unbekannte Angabe.")})
        AvailabilityAnswer.objects.update_or_create(
            option=option,
            membership_id=membership_id,
            defaults={"organization": poll.organization, "answer": value, "by": by},
        )


def open_polls(membership_id: int) -> list[int]:
    """Offene Abfragen, auf die diese Kaderperson (Spieler) noch gar nicht geantwortet hat."""
    now = timezone.now()
    rows = (
        AvailabilityPoll.objects.filter(
            team__members__membership_id=membership_id,
            team__members__role=TeamMember.Role.PLAYER,
            closed_at__isnull=True,
            options__starts_at__gt=now,
        )
        .exclude(deadline__lte=now)
        .exclude(options__answers__membership_id=membership_id)
        .values_list("pk", flat=True)
        .distinct()
    )
    return list(rows)


# --- Spiel aus einer Möglichkeit ---


@transaction.atomic
def create_match(poll: AvailabilityPoll, user, data) -> Match:
    """Legt das Spiel zum gewählten Termin an, übernimmt die Antworten als Zu- und Absagen und
    schließt die Abfrage."""
    # Gesperrt und frisch gelesen: Zwei gleichzeitige Aufrufe legen sonst zwei Spiele an
    # (Sicherheitsprüfung 15.12.2026, N-3)
    poll = AvailabilityPoll.objects.select_for_update().select_related("team").get(pk=poll.pk)
    if poll.match_id is not None:
        raise ValidationError({"option": _("Aus dieser Abfrage ist schon ein Spiel entstanden.")})
    try:
        option = poll.options.get(pk=int(data.get("option")))
    except (AvailabilityOption.DoesNotExist, TypeError, ValueError):
        raise ValidationError({"option": _("Bitte einen Termin wählen.")}) from None
    if option.starts_at <= timezone.now():
        raise ValidationError({"option": _("Dieser Termin liegt in der Vergangenheit.")})
    fields = {k: v for k, v in data.items() if k not in ("option", "starts_at")}
    match = matches.create_match(
        poll.team, user, {**fields, "starts_at": option.starts_at.isoformat()}
    )
    for a in option.answers.all():
        MatchReply.objects.update_or_create(
            match=match,
            membership_id=a.membership_id,
            defaults={"organization": match.organization, "answer": a.answer, "by": a.by},
        )
    poll.match = match
    poll.closed_at = poll.closed_at or timezone.now()
    poll.version += 1
    poll.save(update_fields=["match", "closed_at", "version", "updated_at"])
    record(poll.organization, user, "update", poll, {"Spiel": [None, match.event.title]})
    return match


# --- Nachrichten ---


def can_remind(poll: AvailabilityPoll, now: datetime.datetime | None = None) -> bool:
    now = now or timezone.now()
    if not is_open(poll, now):
        return False
    last = poll.reminded_at or poll.sent_at
    return last is None or last <= now - REMIND_EVERY


@transaction.atomic
def remind(poll: AvailabilityPoll, user) -> None:
    # Gesperrt und frisch gelesen: Gleichzeitige Aufrufe bestehen sonst alle die Zwölf-Stunden-
    # Grenze und erinnern mehrfach (Sicherheitsprüfung 15.12.2026, N-3)
    poll = AvailabilityPoll.objects.select_for_update().get(pk=poll.pk)
    now = timezone.now()
    if not can_remind(poll, now):
        raise ValidationError(
            {"detail": _("Eine Erinnerung geht höchstens alle zwölf Stunden hinaus.")}
        )
    poll.reminded_at = now
    poll.save(update_fields=["reminded_at", "updated_at"])
    record(poll.organization, user, "update", poll, {"Erinnerung": [None, "verschickt"]})
    later(poll, REMIND)


def later(poll: AvailabilityPoll, kind: str) -> None:
    from .tasks import send_poll_notice

    poll_id = poll.pk
    transaction.on_commit(lambda: send_poll_notice.delay(poll_id, kind))


def recipients(poll: AvailabilityPoll, kind: str) -> list[int]:
    players = TeamMember.objects.filter(team_id=poll.team_id, role=TeamMember.Role.PLAYER)
    if kind == REMIND:
        answered = AvailabilityAnswer.objects.filter(option__poll=poll).values_list(
            "membership_id", flat=True
        )
        players = players.exclude(membership_id__in=answered)
    return list(players.values_list("membership_id", flat=True))


def text_of(poll: AvailabilityPoll) -> str:
    days = [f"{timezone.localtime(o.starts_at):%d.%m.}" for o in poll.options.all() if o.starts_at]
    parts = [f"{poll.team.name}: {poll.title}", ", ".join(days[:MAX_OPTIONS])]
    if poll.deadline:
        parts.append(
            _("Antworten bis {tag}").format(tag=f"{timezone.localtime(poll.deadline):%d.%m.%Y}")
        )
    return " · ".join(p for p in parts if p)[:300]


def send(poll_id: int, kind: str) -> int:
    with rls_bypass():
        poll = (
            AvailabilityPoll.objects.select_related("team", "organization")
            .prefetch_related("options")
            .filter(pk=poll_id)
            .first()
        )
        if poll is None or kind not in TITLES or not is_open(poll):
            return 0
        org = poll.organization
        with translation.override(org_language(org)):
            title = _(TITLES[kind])
            text = text_of(poll)
            hint = _("Antworten im Mitgliederbereich unter „Mannschaften“.")
        reached = notify.deliver(
            org,
            recipients(poll, kind),
            title,
            text,
            hint,
            f"{title}: {poll.title}"[:200],
            f"Verfügbarkeitsabfrage {poll_id}",
        )
    logger.info("Verfügbarkeitsabfrage %s: %s erreicht (%s)", poll_id, reached, kind)
    return reached


def purge(now: datetime.datetime | None = None) -> int:
    """Abfragen 90 Tage nach dem letzten Termin löschen (mit Möglichkeiten und Antworten)."""
    limit = (now or timezone.now()) - KEEP
    n = 0
    with rls_bypass():
        for poll in AvailabilityPoll.objects.prefetch_related("options"):
            starts = [o.starts_at for o in poll.options.all()]
            if (max(starts) if starts else poll.created_at) < limit:
                poll.delete()
                n += 1
    return n
