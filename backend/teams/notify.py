"""Nachrichten zu Spielen: Abfrage, Erinnerung, Aufstellung, Verlegung, Absage.

Jede Kaderperson bekommt die Nachricht per App (auch auf den Zugängen ihrer
Erziehungsberechtigten). Wer keine App mit Push hat, bekommt eine Mail an die Adresse der
Mitgliedsakte, Minderjährige auch an Erziehungsberechtigte mit „erhält Rundschreiben“. Die
Stundengrenze für Massenmails gilt (``outbox.rate``); was darüber liegt, entfällt, denn die App
und der Mitgliederbereich zeigen offene Abfragen ohnehin.
"""

from __future__ import annotations

import datetime
import logging

from django.db import transaction
from django.utils import timezone, translation
from django.utils.translation import gettext as _
from django.utils.translation import gettext_noop

from access import leads
from access.modules import module_on
from core.i18n import org_language
from core.tenancy import rls_bypass
from memberaccess.models import PortalAccess
from members import services as member_services
from members.guardians import is_minor
from members.models import ContactPerson, Membership
from outbox import mail, rate
from outbox.push import send_to_user

from .models import Match, MatchReply, TeamMember

logger = logging.getLogger(__name__)

ASK = "ask"
REMIND = "remind"
SQUAD = "squad"
CHANGE = "change"
CANCEL = "cancel"

TITLES = {
    ASK: gettext_noop("Spiel: bitte zu- oder absagen"),
    REMIND: gettext_noop("Erinnerung: bitte zu- oder absagen"),
    SQUAD: gettext_noop("Aufstellung bekanntgegeben"),
    CHANGE: gettext_noop("Spiel geändert"),
    CANCEL: gettext_noop("Spiel abgesagt"),
}

# Erinnerung: zwei Tage vor dem Spiel, frühestens einen halben Tag nach der Abfrage
REMIND_BEFORE = datetime.timedelta(hours=48)
REMIND_AFTER_ASK = datetime.timedelta(hours=12)


def later(match: Match, kind: str) -> None:
    from .tasks import send_match_notice

    match_id = match.pk
    transaction.on_commit(lambda: send_match_notice.delay(match_id, kind))


def recipients(match: Match, kind: str) -> list[int]:
    kader = TeamMember.objects.filter(team_id=match.team_id)
    if kind == SQUAD:
        return list(match.squad.values_list("membership_id", flat=True))
    if kind == REMIND:
        answered = MatchReply.objects.filter(match=match).values_list("membership_id", flat=True)
        return list(
            kader.filter(role=TeamMember.Role.PLAYER)
            .exclude(membership_id__in=answered)
            .values_list("membership_id", flat=True)
        )
    return list(kader.filter(membership__isnull=False).values_list("membership_id", flat=True))


def staff_addresses(match: Match, kind: str) -> list[str]:
    """Mitarbeitende als Trainer oder Betreuer: dieselben Nachrichten wie der ganze Kader, per
    Mail an die Anmeldeadresse. Nominierung und Erinnerung betreffen nur die Spieler."""
    if kind in (SQUAD, REMIND) or not module_on(match.organization, leads.MODULE):
        return []
    rows = TeamMember.objects.filter(
        team_id=match.team_id, employment__isnull=False
    ).select_related("employment__user")
    found = (leads.staff_mail(r.employment) for r in rows if r.employment.is_active)
    return [address for address in found if address]


def deliver_staff(org, addresses: list[str], title: str, text: str, subject: str) -> int:
    body = f"{title}\n{text}\n\n{_('Einzelheiten unter „Meine Leitung“.')}\n"
    return sum(
        int(
            mail.send(
                [address],
                subject,
                body,
                organization=org,
                kind="spiel",
                fail_silently=True,
                language=org_language(org),
            )
        )
        for address in addresses
        if rate.take()
    )


def text_of(match: Match) -> str:
    event = match.event
    start = timezone.localtime(event.starts_at)
    parts = [event.title, f"{start:%d.%m.%Y, %H:%M}"]
    if match.meeting_at:
        point = f" ({match.meeting_point})" if match.meeting_point else ""
        parts.append(
            _("Treffpunkt {zeit}{ort}").format(
                zeit=f"{timezone.localtime(match.meeting_at):%H:%M}", ort=point
            )
        )
    if event.location:
        parts.append(event.location)
    return " · ".join(parts)[:300]


def _mail_addresses(membership) -> list[str]:
    addresses = [member_services.email_of(membership)]
    if is_minor(membership.person):
        addresses += [
            c.email.lower()
            for c in ContactPerson.objects.filter(
                membership=membership, is_guardian=True, receives_mail=True
            )
            if c.email
        ]
    return list(dict.fromkeys(a for a in addresses if a))


def deliver(org, ids, title: str, text: str, hint: str, subject: str, ref: str) -> int:
    """Push an alle Zugänge der Kaderpersonen (auch der Erziehungsberechtigten), sonst Mail;
    zurück: Zahl der erreichten Kaderpersonen. Aufruf ohne Zeilenschutz (``rls_bypass``)."""
    accesses: dict[int, list[tuple[int, int]]] = {}
    for pk, membership_id, user_id in PortalAccess.objects.filter(
        membership_id__in=ids
    ).values_list("pk", "membership_id", "user_id"):
        accesses.setdefault(membership_id, []).append((pk, user_id))
    reached = 0
    without_app = []
    for membership_id in ids:
        pushed = 0
        for access_id, user_id in accesses.get(membership_id, []):
            data = {"v": 1, "t": "info", "access": access_id, "title": title, "text": text}
            try:
                pushed += int(send_to_user(user_id, data) > 0)
            except Exception:  # noqa: BLE001 – Push ist Zugabe, dann eben per Mail
                logger.exception("Push (%s) gescheitert", ref)
        if pushed:
            reached += 1
        else:
            without_app.append(membership_id)
    members = {
        m.pk: m
        for m in Membership.objects.filter(pk__in=without_app).select_related(
            "person", "organization"
        )
    }
    with mail.connection():
        for membership_id in without_app:
            membership = members.get(membership_id)
            if membership is None:
                continue
            addresses = _mail_addresses(membership)
            if not addresses:
                continue
            if not rate.take():
                logger.info("%s: Stundengrenze, keine weiteren Mails", ref)
                break
            body = f"{membership.person.first_name},\n\n{title}\n{text}\n\n{hint}\n"
            ok = mail.send(
                addresses,
                subject,
                body,
                organization=org,
                kind="spiel",
                fail_silently=True,
                language=org_language(org),
            )
            reached += int(ok)
    return reached


def send(match_id: int, kind: str) -> int:
    """Verschickt die Nachricht; zurück: Zahl der erreichten Kaderpersonen."""
    with rls_bypass():
        match = (
            Match.objects.select_related("event", "team", "organization")
            .filter(pk=match_id)
            .first()
        )
        if match is None or kind not in TITLES:
            return 0
        org = match.organization
        with translation.override(org_language(org)):
            title = _(TITLES[kind])
            text = text_of(match)
            hint = _("Antworten und Einzelheiten im Mitgliederbereich unter „Mannschaften“.")
        ids = recipients(match, kind)
        subject = f"{title}: {match.event.title}"[:200]
        reached = deliver(org, ids, title, text, hint, subject, f"Spiel {match_id}")
        with translation.override(org_language(org)):
            reached += deliver_staff(org, staff_addresses(match, kind), title, text, subject)
    logger.info("Spiel %s: %s Kaderpersonen erreicht (%s)", match_id, reached, kind)
    return reached


def due(now: datetime.datetime | None = None) -> list[tuple[int, str]]:
    """Fällige Abfragen und Erinnerungen."""
    now = now or timezone.now()
    open_states = (Match.Status.SCHEDULED, Match.Status.POSTPONED)
    with rls_bypass():
        ask = [
            (m.pk, ASK)
            for m in Match.objects.filter(
                asked_at__isnull=True,
                status__in=open_states,
                event__starts_at__gt=now,
                event__starts_at__lte=now + datetime.timedelta(days=61),
            ).select_related("event", "team")
            if m.event.starts_at - datetime.timedelta(days=m.team.ask_days) <= now
        ]
        remind = [
            (pk, REMIND)
            for pk in Match.objects.filter(
                asked_at__isnull=False,
                asked_at__lte=now - REMIND_AFTER_ASK,
                reminded_at__isnull=True,
                status__in=open_states,
                event__starts_at__gt=now,
                event__starts_at__lte=now + REMIND_BEFORE,
            ).values_list("pk", flat=True)
        ]
    return ask + remind


def send_due(now: datetime.datetime | None = None) -> int:
    now = now or timezone.now()
    sent = 0
    for match_id, kind in due(now):
        field = "asked_at" if kind == ASK else "reminded_at"
        with rls_bypass():
            # Erst markieren, dann senden: lieber eine Nachricht zu wenig als doppelt
            claimed = Match.objects.filter(pk=match_id, **{f"{field}__isnull": True}).update(
                **{field: now}
            )
        if claimed:
            sent += send(match_id, kind)
    return sent
