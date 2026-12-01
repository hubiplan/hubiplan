"""Meldung abgeben oder zurückziehen: der Ablauf, ohne HTTP."""

from __future__ import annotations

from . import documents
from .models import EntryVersion


def _signer(user, org) -> tuple[str, list[str]]:
    """Name und Funktionen der angemeldeten Person in dieser Einheit (für den Brief)."""
    from letterhead.data import contexts_for, user_name

    for ctx in contexts_for(user):
        if ctx.org.pk == org.pk:
            return user_name(user, ctx), [f.name for f in ctx.functions]
    return (user.get_full_name() or user.email), []


def _send_mail(version_id: int, copy_to: str) -> None:
    from outbox import mail

    v = EntryVersion.objects.select_related("entry__call", "entry__organization").get(pk=version_id)
    org = v.entry.organization
    pdf = documents.letter_pdf(v)
    subject = f"{documents.subject(v)} – {org.name}"
    body = (
        f"{v.entry.call.salutation or 'Guten Tag,'}\n\n"
        f"{documents.intro(v)}\n\n"
        "Die Einzelheiten stehen im angehängten Schreiben.\n\n"
        f"Mit freundlichen Grüßen\n{v.signed_by}\n{v.signed_function}\n{org.name}\n"
    )
    attachment = [(documents.filename(v, "pdf"), pdf, "application/pdf")]
    reply_to = [copy_to] if copy_to else None
    mail.send(
        v.sent_to,
        subject,
        body,
        organization=org,
        kind="meldung",
        attachments=attachment,
        reply_to=reply_to,
        fail_silently=True,
        from_name=org.name,
    )
    if copy_to and copy_to.lower() != v.sent_to.lower():
        mail.send(
            copy_to,
            f"Kopie: {subject}",
            f"Diese Meldung ging an {v.sent_to}.\n\n{body}",
            organization=org,
            kind="meldung",
            attachments=attachment,
            fail_silently=True,
            from_name=org.name,
        )


def submit(org, user, entry, d) -> None:
    """Meldung abgeben, als Rückfrage unverändert beantworten oder zurückziehen.

    Hält eine neue Fassung fest, gleicht verbundene Wettbewerbe ab und verschickt bei Meldeweg
    E-Mail das Schreiben nach dem Speichern."""
    from django.core.exceptions import ValidationError as DjangoError
    from django.core.validators import validate_email
    from django.db import transaction
    from django.utils.translation import gettext
    from rest_framework.exceptions import ValidationError

    from audit.log import record

    from . import services
    from .models import Entry

    if entry.status == Entry.Status.WITHDRAWN:
        raise ValidationError(gettext("Die Meldung ist zurückgezogen."))
    channel = d.get("channel")
    call = entry.call
    if call.internal:
        # Von oben ausgeschrieben: die Meldung geht in HUBIplan an den Veranstalter
        channel = EntryVersion.Channel.HUBIPLAN
        withdraw = bool(d.get("withdraw", False))
        if call.strict and not withdraw:
            hints = services.check(entry)
            if hints:
                raise ValidationError(
                    {"hints": [h.text for h in hints]}
                    | {"detail": gettext("Die Ausschreibung lässt so keine Meldung zu.")}
                )
        if entry.status == Entry.Status.RETURNED and not entry.changed and not withdraw:
            # Rückfrage ohne Änderung beantwortet
            entry.status = Entry.Status.SUBMITTED
            entry.question = ""
            entry.save(update_fields=["status", "question", "updated_at"])
            record(org, user, "update", entry, {"Zustand": ["Rückfrage", "abgegeben"]})
            return
    elif channel == EntryVersion.Channel.HUBIPLAN:
        raise ValidationError({"channel": gettext("Bitte einen Meldeweg wählen.")})
    if channel not in EntryVersion.Channel.values:
        raise ValidationError({"channel": gettext("Bitte einen Meldeweg wählen.")})
    withdraw = bool(d.get("withdraw", False))
    if withdraw and entry.status == Entry.Status.DRAFT:
        raise ValidationError(gettext("Ein Entwurf lässt sich löschen, nicht zurückziehen."))
    sent_to = str(d.get("sent_to", "") or "").strip()[:300]
    if channel == EntryVersion.Channel.EMAIL:
        sent_to = str(d.get("email") or call.organizer_email or "").strip()
        try:
            validate_email(sent_to)
        except DjangoError:
            raise ValidationError(
                {"email": gettext("Bitte eine gültige E-Mail-Adresse angeben.")}
            ) from None
    name, functions = _signer(user, org)
    function = str(d.get("function", "") or "").strip()[:200]
    if not function and functions:
        function = functions[0]
    version = services.record_version(
        entry,
        user,
        channel,
        sent_to=sent_to,
        signed_by=name,
        signed_function=function,
        reason=str(d.get("reason", "") or "").strip(),
        withdraw=withdraw,
    )
    entry.refresh_from_db()
    record(
        org,
        user,
        "update",
        entry,
        {
            "Fassung": [None, f"{version.number} ({version.get_kind_display()})"],
            "Meldeweg": [None, version.get_channel_display()],
        },
    )
    if entry.question:
        entry.question = ""
        entry.save(update_fields=["question", "updated_at"])
    if call.internal:
        if withdraw:
            services.sync_internal(entry)
    elif not withdraw:
        services.sync_competition(entry)
    if channel == EntryVersion.Channel.EMAIL:
        transaction.on_commit(lambda: _send_mail(version.pk, user.email))
