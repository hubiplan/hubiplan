"""Rundschreiben prüfen, versenden und als Brief drucken."""

from __future__ import annotations

import datetime
import io
import logging
from xml.sax.saxutils import escape

from django.conf import settings
from django.core import signing
from django.db import transaction
from django.db.models import Q
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers

from core.tenancy import rls_bypass
from members.personsearch import ordered
from organizations.addresses import base_url
from outbox import mail
from outbox import rate as mail_rate

from . import recipients as rcp
from . import text
from .models import MAX_SHORT_BODY, MAX_SHORT_PER_DAY, Circular, CircularRecipient

logger = logging.getLogger(__name__)

OPT_OUT_SALT = "circulars.optout"


# --- Abmeldung ---


def opt_out_token(membership_id: int) -> str:
    return signing.dumps({"m": membership_id}, salt=OPT_OUT_SALT, compress=True)


def opt_out_membership(token: str) -> int | None:
    try:
        data = signing.loads(token, salt=OPT_OUT_SALT)
    except signing.BadSignature:
        return None
    return data.get("m") if isinstance(data, dict) else None


def opt_out_url(membership_id: int, organization=None) -> str:
    return f"{base_url(organization)}/rundschreiben/abmelden/{opt_out_token(membership_id)}"


# --- Absender ---


def sender_name(circular: Circular) -> str:
    if circular.department_id:
        return circular.department.name
    return circular.organization.name


def letter_org(circular: Circular):
    """Briefkopf: der Verein bzw. Dachverband (Abteilungen schreiben im Briefkopf des Vereins)."""
    return circular.organization


def reply_to(circular: Circular, user=None) -> list[str]:
    address = circular.reply_to or getattr(circular.sent_by, "email", "") or ""
    if not address and user is not None:
        address = user.email
    return [address] if address else []


# --- Prüfen ---


def problems(circular: Circular) -> dict[str, str]:
    errors = {}
    if not circular.subject.strip():
        errors["subject"] = gettext("Bitte einen Betreff eingeben.")
    if not circular.body.strip():
        errors["body"] = gettext("Bitte einen Text eingeben.")
    if circular.kind == Circular.Kind.SHORT:
        if len(circular.body) > MAX_SHORT_BODY:
            errors["body"] = gettext(
                "Eine Kurzmitteilung hat höchstens {MAX_SHORT_BODY} Zeichen."
            ).format(MAX_SHORT_BODY=MAX_SHORT_BODY)
        if circular.pk and circular.attachments.exists():
            errors["attachments"] = gettext("Kurzmitteilungen haben keine Anhänge.")
    unknown = text.unknown_placeholders(circular.subject, circular.body)
    if unknown:
        names = ", ".join("{" + u + "}" for u in unknown)
        known = ", ".join("{" + p + "}" for p in text.PLACEHOLDERS)
        errors["body"] = gettext("Unbekannte Platzhalter: {names}. Möglich sind {known}.").format(
            names=names, known=known
        )
    return errors


def used_placeholders(circular: Circular) -> set[str]:
    found = text.PLACEHOLDER_RE.findall(f"{circular.subject}\n{circular.body}")
    return {f for f in found if f in text.PLACEHOLDERS}


# --- Inhalt ---


def unsubscribable(circular: Circular) -> bool:
    return circular.kind == Circular.Kind.INFO and circular.audience == Circular.Audience.MEMBERS


def from_name(circular: Circular, user=None) -> str:
    """Angezeigter Absender: „Person (Verein)“; ohne Konto die Adresse des Absenders."""
    org = sender_name(circular)
    person = circular.sent_by or circular.created_by or user
    who = (person.get_full_name().strip() or person.email) if person else circular.reply_to
    return f"{who} ({org})" if who else org


def mail_footer(circular: Circular, membership_id: int | None) -> tuple[str, str]:
    """Abmeldezeile als Text und HTML (nur bei Informationen an Mitglieder).

    Wer im Auftrag von wem schreibt, steht schon in der Fußzeile des Postausgangs.
    """
    plain: list[str] = []
    html: list[str] = []
    if unsubscribable(circular) and membership_id:
        url = opt_out_url(membership_id, circular.organization)
        plain.append(f"Keine Informationen mehr per E-Mail? Abmelden: {url}")
        html.append(
            f'Keine Informationen mehr per E-Mail? <a href="{escape(url)}">Hier abmelden</a>.'
        )
    return "\n".join(plain), "<br>".join(html)


def rsvp_block(circular: Circular, membership_id: int | None, test: bool) -> tuple[str, str]:
    """Persönlicher Rückmeldelink bei einem Rundschreiben zum Termin (Text und HTML)."""
    from events import rsvp_link

    event = circular.event if circular.event_id else None
    if event is None or not rsvp_link.offers_link(event) or not (membership_id or test):
        return "", ""
    label = "Zu- oder absagen (ohne Anmeldung)"
    if test:
        hint = "In der Probemail steht hier der persönliche Link jedes Empfängers."
        return f"{label}: {hint}", f"<p><strong>{escape(label)}:</strong> {escape(hint)}</p>"
    link = rsvp_link.url(event, membership_id)
    return (
        f"{label}: {link}",
        f'<p><a href="{escape(link)}" style="font-weight:bold">{escape(label)}</a></p>',
    )


def render_mail(
    circular: Circular, values: dict, membership_id: int | None, *, test: bool = False
) -> dict:
    subject = text.fill(circular.subject, values).replace("\n", " ").strip()
    body = text.fill(circular.body, values)
    foot_plain, foot_html = mail_footer(circular, membership_id)
    rsvp_plain, rsvp_html = rsvp_block(circular, membership_id, test)
    plain = f"{text.to_plain(body)}\n"
    if rsvp_plain:
        plain = f"{plain}\n{rsvp_plain}\n"
    foot = ""
    if foot_plain:
        plain = f"{plain}\n{foot_plain}\n"
        foot = f'<p style="margin-top:24px;font-size:12px;color:#666">{foot_html}</p>'
    html = (
        '<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5">'
        f"{text.to_html(body)}{rsvp_html}{foot}</div>"
    )
    headers = {}
    if unsubscribable(circular) and membership_id:
        headers["List-Unsubscribe"] = f"<{opt_out_url(membership_id, circular.organization)}>"
    return {"subject": subject[:300], "body": plain, "html": html, "headers": headers}


def stored_attachments(circular: Circular) -> list[dict]:
    """Anhänge für den Postausgang (Pfad relativ zum privaten Speicher)."""
    return [
        {
            "name": att.name,
            "path": att.file.name,
            "size": att.size,
            "content_type": "application/pdf",
        }
        for att in circular.attachments.all()
    ]


def calendar_part(recipient: CircularRecipient, circular: Circular):
    """Rundschreiben zu einem Termin mit Rückmeldung: Kalenderteil für „Annehmen/Ablehnen“
    im Mailprogramm (Termine aus dem Mailprogramm, W1b)."""
    if not circular.event_id or not recipient.membership_id:
        return None
    from events.mail_intake import calendar_for

    try:
        return calendar_for(circular.event, recipient.membership_id, recipient.email, "")
    except Exception:  # noqa: BLE001 – Zugabe; die Mail geht auch ohne
        logger.exception("Kalenderteil zum Rundschreiben %s nicht erzeugt", circular.pk)
        return None


def deliver(recipient: CircularRecipient, circular: Circular, attachments: list[dict]) -> bool:
    content = render_mail(circular, recipient.values, recipient.membership_id)
    return mail.send(
        recipient.email,
        content["subject"],
        content["body"],
        html=content["html"],
        headers=content["headers"],
        organization=circular.organization,
        kind="rundschreiben",
        from_name=from_name(circular),
        reply_to=reply_to(circular) or None,
        stored_attachments=attachments,
        fail_silently=True,
        calendar=calendar_part(recipient, circular),
    )


# --- Versand ---


@transaction.atomic
def start_sending(circular: Circular, user) -> dict[str, int]:
    """Empfänger festhalten und den Versand im Hintergrund anstoßen."""
    circular = Circular.objects.select_for_update().get(pk=circular.pk)
    if not circular.is_draft:
        raise serializers.ValidationError(gettext("Dieses Rundschreiben wurde bereits versendet."))
    errors = problems(circular)
    if errors:
        raise serializers.ValidationError(errors)
    if circular.kind == Circular.Kind.SHORT:
        check_short_limit(circular)
    selection = rcp.select(circular)
    chosen = selection.chosen
    from peering import packet_circulars

    remote = packet_circulars.remote_targets(circular)
    if not chosen and not remote:
        raise serializers.ValidationError(gettext("Für diese Auswahl gibt es keine Empfänger."))
    # Anhänge vor dem Versand noch einmal auf Viren prüfen (Fachfrage FQ16)
    from core import virenscan

    for att in circular.attachments.all():
        virenscan.release_ok(
            att.file, att.name, "Anhang eines Rundschreibens", key=f"rundschreiben:{att.pk}"
        )
    rcp.fill_values(circular, selection, used_placeholders(circular))
    now = timezone.now()
    rows = recipient_rows(circular, chosen)
    CircularRecipient.objects.bulk_create(rows, batch_size=500)
    counts = {
        ch: sum(1 for r in rows if r.channel == ch) for ch in ("app", "mail", "letter", "portal")
    }
    mails = counts["mail"] + counts["app"]
    circular.status = Circular.Status.SENDING if mails else Circular.Status.SENT
    circular.sent_by = user
    circular.sent_at = now
    if not circular.reply_to and user is not None:
        circular.reply_to = user.email
    circular.save(update_fields=["status", "sent_by", "sent_at", "reply_to", "updated_at"])
    if remote:
        # Vereine auf anderen Instanzen verschicken selbst (Verbund, ohne Mailadressen)
        packet_circulars.forward(circular)
    if mails:
        from .tasks import send_circular

        transaction.on_commit(lambda: send_circular.delay(circular.pk))
    else:
        _after_sending(circular)
    return counts


def recipient_rows(circular: Circular, chosen) -> list[CircularRecipient]:
    rows = []
    for c in chosen:
        rows.append(
            CircularRecipient(
                organization_id=circular.organization_id,
                circular=circular,
                club=c.club,
                membership_id=c.membership_id,
                registration_id=c.registration_id,
                user_id=c.user_id,
                first_name=c.first_name[:100],
                last_name=c.last_name[:100],
                # Bei der App bleibt die Mail als Ersatz, falls kein Push ankommt
                email=c.email if c.channel in ("mail", "app") else "",
                address=c.address,
                values=c.values,
                channel=c.channel,
                status=INITIAL_STATUS[c.channel],
            )
        )
    return rows


def send_to_latecomer(registration_id: int) -> int:
    """Schon verschickte Infoschreiben zum Termin an eine spätere Anmeldung (A5, Schalter
    „an Nachzügler mitschicken“, Vorgabe an). Gibt die Zahl der Infoschreiben zurück."""
    from registrations.models import Registration

    done = 0
    with rls_bypass():
        reg = (
            Registration.objects.select_related("setup__event")
            .filter(pk=registration_id, status=Registration.Status.REGISTERED)
            .first()
        )
        if reg is None:
            return 0
        sent = (
            Circular.objects.filter(
                event=reg.setup.event,
                audience=Circular.Audience.REGISTERED,
                status__in=[Circular.Status.SENDING, Circular.Status.SENT],
            )
            .exclude(recipients__registration=reg)
            .select_related("organization", "department", "event")
            .order_by("sent_at", "pk")
        )
        for circular in sent:
            if (circular.filters or {}).get("latecomers") is False:
                continue
            selection = rcp.select(circular, only_registration=reg.pk)
            if not selection.chosen:
                continue
            rcp.fill_values(circular, selection, used_placeholders(circular))
            rows = recipient_rows(circular, selection.chosen)
            with transaction.atomic():
                CircularRecipient.objects.bulk_create(rows)
                if any(r.status == CircularRecipient.Status.PENDING for r in rows):
                    Circular.objects.filter(pk=circular.pk).update(status=Circular.Status.SENDING)
                    from .tasks import send_circular

                    pk = circular.pk
                    transaction.on_commit(lambda pk=pk: send_circular.delay(pk))
            done += 1
    return done


INITIAL_STATUS = {
    "mail": CircularRecipient.Status.PENDING,
    "app": CircularRecipient.Status.PENDING,
    "letter": CircularRecipient.Status.LETTER,
    "portal": CircularRecipient.Status.PORTAL,
}


def check_short_limit(circular: Circular) -> None:
    """Schutz vor Versehen: höchstens MAX_SHORT_PER_DAY Kurzmitteilungen je Einheit und Tag."""
    since = timezone.now() - datetime.timedelta(days=1)
    sent = Circular.objects.filter(
        organization_id=circular.organization_id,
        department_id=circular.department_id,
        kind=Circular.Kind.SHORT,
        sent_at__gte=since,
    ).count()
    if sent >= MAX_SHORT_PER_DAY:
        raise serializers.ValidationError(
            gettext(
                "Heute gingen schon {sent} Kurzmitteilungen hinaus (höchstens "
                "{MAX_SHORT_PER_DAY} je Tag). Bitte morgen erneut oder als Rundschreiben."
            ).format(sent=sent, MAX_SHORT_PER_DAY=MAX_SHORT_PER_DAY)
        )


# --- Push an die App ---

PUSH_TEXT = 300


def push_data(recipient: CircularRecipient, circular: Circular, access_id: int) -> dict:
    """Inhalt der Push-Nachricht (wird für das Gerät verschlüsselt)."""
    body = text.to_plain(text.fill(circular.body, recipient.values)).strip()
    if len(body) > PUSH_TEXT:
        body = body[: PUSH_TEXT - 1].rstrip() + "…"
    return {
        "v": 1,
        "t": "circular",
        "access": access_id,
        "id": circular.pk,
        "kind": circular.kind,
        "title": text.fill(circular.subject, recipient.values).replace("\n", " ").strip()[:200],
        "text": body,
        "from": sender_name(circular),
        **event_push(circular),
    }


def event_push(circular: Circular) -> dict:
    """Rundschreiben zum Termin: Die App öffnet den Termin und bietet Zu- und Absage an."""
    from events import rsvp_link

    event = circular.event if circular.event_id else None
    if event is None:
        return {}
    data: dict = {"event": event.pk}
    if rsvp_link.offers_link(event):
        data["rsvp"] = True
        if event.rsvp_maybe:
            data["maybe"] = True
    return data


def deliver_app(recipient: CircularRecipient, circular: Circular) -> bool:
    from memberaccess.models import PortalAccess
    from outbox.push import send_to_user

    access = (
        PortalAccess.objects.filter(membership_id=recipient.membership_id)
        .values_list("pk", "user_id")
        .first()
    )
    if access is None:
        return False
    return send_to_user(access[1], push_data(recipient, circular, access[0])) > 0


def _after_sending(circular: Circular) -> None:
    """Verbund: weitergegebene Rundschreiben melden ihre Zahlen nach oben."""
    from peering import packet_circulars

    packet_circulars.after_sending(circular)


RATE_RETRY_SECONDS = 5 * 60


def mail_budget() -> int | None:
    """Wie viele Rundschreiben-Mails jetzt noch gehen (``None``: ohne Grenze).

    Grenze ist ``MAIL_RATE_PER_HOUR`` (z. B. 100/h beim Hestia-Postfach); ein Zehntel
    bleibt frei für Anmelde- und Systemmails. Gezählt werden alle Mails der letzten
    Stunde im Postausgang und alle gerade beanspruchten Empfänger, deren Mail noch
    unterwegs ist.
    """
    limit = settings.MAIL_RATE_PER_HOUR
    if not limit:
        return None
    return max(0, mail_rate.room(limit))


def pending_recipients(since: datetime.datetime) -> int:
    """Beanspruchte Empfänger, deren Mail noch unterwegs ist; zählen zur Stundengrenze des
    Postausgangs mit (angemeldet in ``apps.py``)."""
    return CircularRecipient.objects.filter(
        status=CircularRecipient.Status.SENDING, sent_at__gte=since
    ).count()


def mail_room_for_claimed() -> bool:
    """Darf ein schon beanspruchter App-Empfänger jetzt auch eine Mail bekommen?

    Er zählt beim Beanspruchen schon mit; es reicht also, dass die Grenze nicht überschritten
    ist. Unter derselben Sperre wie ``claim``."""
    limit = settings.MAIL_RATE_PER_HOUR
    if not limit:
        return True
    from django.db import connection

    with transaction.atomic():
        with connection.cursor() as cursor:
            cursor.execute("SELECT pg_advisory_xact_lock(%s, %s)", list(mail_rate.LOCK))
        return mail_rate.room(limit) >= 0


def claim(recipient_pk: int, *, mail: bool = True) -> bool | None:
    """Empfänger zum Versand beanspruchen und dabei einen Platz der Stundengrenze belegen.

    ``True``: beansprucht. ``False``: schon von einem anderen Lauf beansprucht.
    ``None``: Stundengrenze erreicht. Prüfen und Beanspruchen geschehen unter einer
    instanzweiten Sperre; zwei Versandläufe können denselben freien Platz also nicht
    beide nutzen. Der beanspruchte Empfänger zählt bis zum Abschluss mit.

    ``mail=False``: Zustellung per App; die Stundengrenze für Mails gilt dafür nicht
    (Audit 03.11. GA-F05).
    """
    with transaction.atomic():
        if mail and settings.MAIL_RATE_PER_HOUR:
            from django.db import connection

            with connection.cursor() as cursor:
                cursor.execute("SELECT pg_advisory_xact_lock(%s, %s)", list(mail_rate.LOCK))
            if mail_budget() <= 0:
                return None
        # Erst vermerken, dann senden: lieber eine Mail zu wenig als doppelt
        return bool(
            CircularRecipient.objects.filter(
                pk=recipient_pk, status=CircularRecipient.Status.PENDING
            ).update(status=CircularRecipient.Status.SENDING, sent_at=timezone.now())
        )


def send_pending(circular_id: int) -> int:
    """Hintergrund: offene Mails eines Rundschreibens verschicken.

    Mit Stundengrenze (``MAIL_RATE_PER_HOUR``) geht nur so viel hinaus, wie die
    Grenze erlaubt; der Rest folgt in einem späteren Durchlauf.
    """
    sent = 0
    limited = False
    with rls_bypass():
        circular = (
            Circular.objects.select_related("organization", "department", "sent_by")
            .filter(pk=circular_id)
            .first()
        )
        if circular is None:
            return 0
        attachments = stored_attachments(circular)
        pending = circular.recipients.filter(status=CircularRecipient.Status.PENDING)
        # Eine SMTP-Verbindung für alle Mails dieses Laufs (Gesamtaudit 15.11., PF-09)
        with mail.connection():
            for recipient in pending.iterator(chunk_size=200):
                app = recipient.channel == CircularRecipient.Channel.APP
                if limited and not app:
                    continue  # Stundengrenze erreicht; App-Empfänger kommen trotzdem weiter an
                claimed = claim(recipient.pk, mail=not app)
                if claimed is None:
                    limited = True
                    continue
                if not claimed:
                    continue
                if app:
                    if deliver_app(recipient, circular):
                        sent += 1
                        error = ""
                        if circular.also_mail and recipient.email:
                            # Zusätzlich per Mail, wenn die Stundengrenze es zulässt
                            if not mail_room_for_claimed():
                                error = (
                                    "Per App zugestellt; keine zusätzliche Mail (Stundengrenze)."
                                )
                            elif not deliver(recipient, circular, attachments):
                                error = "Per App zugestellt; die zusätzliche Mail schlug fehl."
                        CircularRecipient.objects.filter(pk=recipient.pk).update(
                            status=CircularRecipient.Status.SENT, error=error
                        )
                        continue
                    if not recipient.email:
                        CircularRecipient.objects.filter(pk=recipient.pk).update(
                            status=CircularRecipient.Status.FAILED,
                            error="Push nicht zustellbar; im Mitgliederbereich sichtbar.",
                        )
                        continue
                    # Kein Gerät erreicht: Ersatz per Mail, bei erreichter Stundengrenze später
                    recipient.channel = CircularRecipient.Channel.MAIL
                    if not mail_room_for_claimed():
                        CircularRecipient.objects.filter(pk=recipient.pk).update(
                            channel=CircularRecipient.Channel.MAIL,
                            status=CircularRecipient.Status.PENDING,
                            sent_at=None,
                        )
                        limited = True
                        continue
                    CircularRecipient.objects.filter(pk=recipient.pk).update(
                        channel=CircularRecipient.Channel.MAIL
                    )
                ok = deliver(recipient, circular, attachments)
                if ok:
                    sent += 1
                    CircularRecipient.objects.filter(pk=recipient.pk).update(
                        status=CircularRecipient.Status.SENT
                    )
                else:
                    CircularRecipient.objects.filter(pk=recipient.pk).update(
                        status=CircularRecipient.Status.FAILED,
                        error="Versand fehlgeschlagen (siehe Postausgang).",
                    )
        if not circular.recipients.filter(status=CircularRecipient.Status.PENDING).exists():
            Circular.objects.filter(pk=circular.pk).update(status=Circular.Status.SENT)
            circular.status = Circular.Status.SENT
            _after_sending(circular)
        elif limited and not settings.CELERY_TASK_ALWAYS_EAGER:
            # Stundengrenze erreicht: später weiter
            from .tasks import send_circular

            send_circular.apply_async((circular.pk,), countdown=RATE_RETRY_SECONDS)
    logger.info("Rundschreiben %s: %s zugestellt", circular_id, sent)
    return sent


UNCLEAR_AFTER = datetime.timedelta(minutes=15)


def is_unclear(recipient: CircularRecipient, now: datetime.datetime | None = None) -> bool:
    """Mail seit über 15 Minuten beansprucht, ohne Ergebnis: Ob sie rausging, ist offen."""
    now = now or timezone.now()
    return (
        recipient.status == CircularRecipient.Status.SENDING
        and recipient.sent_at is not None
        and recipient.sent_at < now - UNCLEAR_AFTER
    )


STALLED_AFTER = datetime.timedelta(minutes=15)


def resume_stalled() -> int:
    """Rundschreiben mit wartenden Empfängern, deren Versand nicht weiterläuft, erneut
    anstoßen (Wiederanlauf nach verlorenem Hintergrundauftrag, Audit 31.10. R-CIR-01)."""
    from .tasks import send_circular

    cutoff = timezone.now() - STALLED_AFTER
    with rls_bypass():
        stalled = list(
            Circular.objects.filter(status=Circular.Status.SENDING, sent_at__lt=cutoff)
            .filter(recipients__status=CircularRecipient.Status.PENDING)
            .values_list("pk", flat=True)
            .distinct()
        )
    for pk in stalled:
        send_circular.delay(pk)
    return len(stalled)


@transaction.atomic
def resend(circular: Circular) -> int:
    """Fehlgeschlagene und unklare Mails erneut einreihen. Unklare können doppelt
    ankommen; das entscheidet der Vorstand bewusst."""
    cutoff = timezone.now() - UNCLEAR_AFTER
    again = circular.recipients.filter(
        channel__in=(CircularRecipient.Channel.MAIL, CircularRecipient.Channel.APP)
    ).filter(
        Q(status=CircularRecipient.Status.FAILED)
        | Q(status=CircularRecipient.Status.SENDING, sent_at__lt=cutoff)
    )
    count = again.update(status=CircularRecipient.Status.PENDING, error="", sent_at=None)
    # Noch nie gestartete Empfänger (Auftrag nach dem Speichern verloren) ebenfalls
    # anstoßen (Audit 31.10. R-CIR-01); der Versand beansprucht jeden Empfänger atomar
    waiting = circular.recipients.filter(status=CircularRecipient.Status.PENDING).count()
    if count or waiting:
        Circular.objects.filter(pk=circular.pk).update(status=Circular.Status.SENDING)
        from .tasks import send_circular

        transaction.on_commit(lambda: send_circular.delay(circular.pk))
    return count


def send_test(circular: Circular, user) -> str:
    """Probemail an den angemeldeten Benutzer, mit den Werten des ersten Empfängers."""
    errors = problems(circular)
    if errors:
        raise serializers.ValidationError(errors)
    if not user.email:
        raise serializers.ValidationError(
            gettext("Für dein Konto ist keine E-Mail-Adresse hinterlegt.")
        )
    selection = rcp.select(circular)
    rcp.fill_values(circular, selection, used_placeholders(circular))
    first = selection.chosen[0] if selection.chosen else None
    values = first.values if first else {"Vorname": user.first_name, "Nachname": user.last_name}
    content = render_mail(circular, values, first.membership_id if first else None, test=True)
    # Auch die Probe geht per Mail hinaus: Anhänge wie beim Versand prüfen (Fachfrage FQ16)
    from core import virenscan

    for att in circular.attachments.all():
        virenscan.release_ok(
            att.file, att.name, "Anhang eines Rundschreibens", key=f"rundschreiben:{att.pk}"
        )
    mail.send(
        user.email,
        f"[Probe] {content['subject']}",
        content["body"],
        html=content["html"],
        organization=circular.organization,
        kind="rundschreiben-probe",
        from_name=from_name(circular, user),
        reply_to=reply_to(circular, user) or None,
        stored_attachments=stored_attachments(circular),
    )
    return user.email


# --- Serienbrief ---


def render_letters(circular: Circular, items: list[tuple[str, dict]]) -> bytes:
    """Briefe als ein PDF: je Empfänger (Anschrift, Werte) eine neue Seite."""
    from reportlab.lib.units import mm
    from reportlab.platypus import (
        ListFlowable,
        ListItem,
        Paragraph,
        Spacer,
    )

    from letterhead.data import letter_data
    from letterhead.pdf import LetterDocument, text_styles

    data = letter_data(circular.department or letter_org(circular))
    st = text_styles(data)
    body_style = st["body"]
    date = timezone.localtime(circular.sent_at or timezone.now()).date()
    info = [
        *((label, value) for label, value in data.contact if label in ("Telefon", "E-Mail")),
        ("Datum", f"{date:%d.%m.%Y}"),
    ]
    attachments = [a.name for a in circular.attachments.all()]
    story: list = []
    for n, (address, values) in enumerate(items):
        story.extend(LetterDocument.start(data, address.splitlines(), info, n == 0))
        subject = text.fill(circular.subject, values)
        story.append(Paragraph(escape(subject), st["title"]))
        story.append(Spacer(1, 2 * mm))
        for block in text.blocks(text.fill(circular.body, values)):
            if block.kind == "p":
                story.append(
                    Paragraph("<br/>".join(text.inline_html(x) for x in block.lines), body_style)
                )
            else:
                story.append(
                    ListFlowable(
                        [ListItem(Paragraph(text.inline_html(x), body_style)) for x in block.lines],
                        bulletType="bullet" if block.kind == "ul" else "1",
                        start=None if block.kind == "ol" else "•",
                        leftIndent=12,
                    )
                )
        if circular.department_id:
            story.append(Spacer(1, 2 * mm))
            story.append(Paragraph(escape(circular.department.name), body_style))
        if attachments:
            story.append(Spacer(1, 4 * mm))
            story.append(Paragraph("Anlagen: " + escape(", ".join(attachments)), st["small"]))
    if not story:
        story.append(
            Paragraph("Keine Briefe: alle Empfänger haben eine E-Mail-Adresse.", st["normal"])
        )
    buf = io.BytesIO()
    LetterDocument(
        buf,
        [data],
        title=circular.subject or "Rundschreiben",
        author=data.name,
    ).build(story)
    return buf.getvalue()


def letters_pdf(circular: Circular, preview: bool = False) -> bytes:
    if circular.is_draft or preview:
        selection = rcp.select(circular)
        letters = [c for c in selection.chosen if c.channel == "letter"]
        if preview and not letters:
            letters = selection.chosen[:1]
        letters = letters[:1] if preview else letters
        sel = rcp.Selection(letters, selection.jubilees)
        rcp.fill_values(circular, sel, used_placeholders(circular))
        return render_letters(circular, [(c.address, c.values) for c in letters])
    rows = ordered(
        circular.recipients.filter(channel=CircularRecipient.Channel.LETTER),
        "last_name",
        "first_name",
        "pk",
    )
    return render_letters(circular, [(r.address, r.values) for r in rows])


def apply_list(circular: Circular) -> None:
    """Rundschreiben an einen Verteiler: Empfängerkreis und Auswahl aus dessen Muster
    übernehmen (so zählt immer die aktuelle Auswahl des Verteilers)."""
    ml = circular.mailing_list
    if ml is None:
        return
    pattern = ml.pattern
    filters = dict(pattern.filters or {})
    if circular.audience != pattern.audience or (circular.filters or {}) != filters:
        circular.audience = pattern.audience
        circular.filters = filters
        circular.save(update_fields=["audience", "filters", "updated_at"])


def list_pattern(org, dept, user, audience, name: str) -> Circular:
    """Muster-Rundschreiben eines Verteilers: Es trägt Empfängerkreis und Filter."""
    return Circular.objects.create(
        organization=org,
        department=dept,
        kind=Circular.Kind.INFO,
        audience=audience,
        subject=f"Verteiler {name}"[:200],
        created_by=user,
    )
