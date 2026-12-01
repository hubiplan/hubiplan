"""Zwei-Faktor-Anmeldung eines Rolleninhabers zurücksetzen: der Ablauf, ohne HTTP.

Wer das darf und die frische Bestätigung prüft ``views.AssignmentViewSet.reset_mfa``.
"""

from __future__ import annotations

from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers

from accounts.models import User
from audit.log import record
from organizations.platform_public import instance_name


def reset(org, actor, assignment) -> None:
    """Faktoren löschen, Konto absichern, protokollieren, Konto und Betreiber benachrichtigen."""
    from allauth.mfa.models import Authenticator

    from accounts.security import secure_account
    from core.alarm import send_alert
    from core.i18n import language_of, user_language
    from outbox import mail

    target = assignment.user
    removed, _ = Authenticator.objects.filter(user=target).delete()
    if not removed:
        raise serializers.ValidationError(
            {"detail": gettext("Für dieses Konto ist keine Zwei-Faktor-Anmeldung eingerichtet.")}
        )
    User.objects.filter(pk=target.pk).update(mfa_required_by=timezone.now())
    secure_account(target, devices=True, recovery=True)
    record(
        org,
        actor,
        "update",
        assignment,
        {"Zwei-Faktor-Anmeldung": ["eingerichtet", f"zurückgesetzt von {actor.email}"]},
    )
    actor_email = actor.email
    with language_of(target):
        subject = gettext(
            "Ihre Zwei-Faktor-Anmeldung bei {instanz} – {org} wurde zurückgesetzt"
        ).format(instanz=instance_name(), org=org.name)
        body = (
            gettext("Guten Tag,")
            + "\n\n"
            + gettext(
                "{actor} hat Ihre Zwei-Faktor-Anmeldung zurückgesetzt ({org}). Bitte "
                "richten Sie sie nach der nächsten Anmeldung unter „Mein Konto › Anmeldung "
                "& Sicherheit“ neu ein; bis dahin ruhen Rollenverwaltung, Exporte und "
                "Kasse. App-Geräte wurden abgemeldet."
            ).format(actor=actor_email, org=org.name)
            + "\n\n"
            + gettext(
                "Bestehende Browser-Anmeldungen und offene Dienst-Anmeldungen wurden "
                "widerrufen. Verknüpfungen für die Anmeldung über Partnerinstanzen müssen "
                "Sie nach der Neueinrichtung bewusst erneut verbinden. Bereits bei "
                "externen Diensten angemeldete Sitzungen sind dort gesondert zu beenden."
            )
            + "\n\n"
            + gettext(
                "Wenn Sie das nicht veranlasst haben, wenden Sie sich bitte an {org}."
            ).format(org=org.name)
            + "\n"
        )
    language = user_language(target)
    transaction.on_commit(
        lambda: mail.send(
            target.email,
            subject,
            body,
            organization=org,
            kind="zugang",
            language=language,
        )
    )
    transaction.on_commit(
        lambda: send_alert(
            "Zwei-Faktor-Anmeldung zurückgesetzt",
            [f"Konto: {target.email}", f"durch: {actor.email}", f"in: {org.name}"],
        )
    )
