"""Nachrichten an das eigene Konto nach sicherheitsrelevanten Änderungen."""

from __future__ import annotations

from django.utils.translation import gettext

from core.i18n import language_of, user_language
from organizations.platform_public import instance_name
from outbox import mail


def password_changed(user, had_password: bool) -> None:
    """Mail an das Konto: Passwort geändert bzw. zum ersten Mal festgelegt."""
    with language_of(user):
        if had_password:
            subject = gettext("Ihr Passwort wurde geändert")
            intro = gettext(
                "für Ihr Konto {email} bei {instanz} wurde soeben das Passwort geändert."
            )
        else:
            subject = gettext("Ihr Passwort wurde festgelegt")
            intro = gettext(
                "für Ihr Konto {email} bei {instanz} wurde soeben das Passwort festgelegt."
            )
        body = (
            gettext("Guten Tag,")
            + "\n\n"
            + intro.format(email=user.email, instanz=instance_name())
            + "\n\n"
            + gettext(
                "Waren Sie das nicht? Dann setzen Sie es bitte sofort über „Passwort "
                "vergessen“ auf der Anmeldeseite zurück und informieren Sie den Vorstand."
            )
            + "\n"
        )
    mail.send(
        user.email,
        subject,
        body,
        kind="konto",
        fail_silently=True,
        language=user_language(user),
    )
