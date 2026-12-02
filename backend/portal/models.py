"""Mitgliederbereich (Meilenstein 7).

Den Zugang selbst (``PortalAccess``) führt der Bereich ``memberaccess``.

- ``LoginLink`` ist ein persönlicher, einmal nutzbarer Anmeldelink.
- ``ChangeRequest`` ist eine Änderungsmeldung des Mitglieds, die der Vorstand
  bestätigt oder ablehnt.
"""

from __future__ import annotations

import hashlib
import secrets

from django.conf import settings
from django.db import models
from django.utils import timezone
from django.utils.translation import gettext_lazy

from core.encfields import EncryptedJSONField


def hash_token(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


class LoginLink(models.Model):
    """Persönlicher Anmeldelink ohne Passwort: einmal nutzbar, zeitlich begrenzt."""

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="login_links"
    )
    # Verein bzw. Abteilung, die den Link erzeugt hat (leer = selbst angefordert)
    organization = models.ForeignKey(
        "organizations.Organization",
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="+",
    )
    token_hash = models.CharField(max_length=64, unique=True)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name="+"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    used_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        verbose_name = "Anmeldelink"
        verbose_name_plural = "Anmeldelinks"
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"Anmeldelink {self.pk}"

    @staticmethod
    def new_token() -> str:
        return secrets.token_urlsafe(32)

    @property
    def is_open(self) -> bool:
        return self.used_at is None and self.expires_at > timezone.now()


class ChangeRequest(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", gettext_lazy("offen")
        ACCEPTED = "accepted", gettext_lazy("übernommen")
        REJECTED = "rejected", gettext_lazy("abgelehnt")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    membership = models.ForeignKey(
        "members.Membership", on_delete=models.CASCADE, related_name="change_requests"
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        verbose_name="gemeldet von",
        on_delete=models.SET_NULL,
        null=True,
        related_name="+",
    )
    # Nur die geänderten Felder: {"email": "neu@…", "street": …}
    data = EncryptedJSONField("Änderungen", default=dict)
    # Werte zum Zeitpunkt der Meldung (zum Vergleich)
    previous = EncryptedJSONField("bisherige Werte", default=dict)
    message = models.CharField("Nachricht", max_length=500, blank=True)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.PENDING)
    response = models.CharField("Antwort", max_length=500, blank=True)
    decided_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="+"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    decided_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        verbose_name = "Änderungsmeldung"
        verbose_name_plural = "Änderungsmeldungen"
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"Änderungsmeldung {self.pk} ({self.get_status_display()})"


class CancellationRequest(models.Model):
    """Kündigung, die ein Mitglied im Mitgliederbereich einreicht.

    Der Verein bestätigt sie; erst dann wird der Austritt eingetragen. Das Datum ergibt
    sich aus Frist und Termin der Einstellungen, das Mitglied darf ein späteres wählen."""

    class Status(models.TextChoices):
        PENDING = "pending", gettext_lazy("offen")
        ACCEPTED = "accepted", gettext_lazy("bestätigt")
        REJECTED = "rejected", gettext_lazy("abgelehnt")
        WITHDRAWN = "withdrawn", gettext_lazy("zurückgenommen")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    membership = models.ForeignKey(
        "members.Membership", on_delete=models.CASCADE, related_name="cancellation_requests"
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        verbose_name="eingereicht von",
        on_delete=models.SET_NULL,
        null=True,
        related_name="+",
    )
    exit_date = models.DateField("Austritt zum")
    # Frühestes Datum nach Satzung zum Zeitpunkt der Kündigung (zum Vergleich)
    earliest_date = models.DateField("frühestens zum")
    message = models.CharField("Nachricht", max_length=500, blank=True)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.PENDING)
    response = models.CharField("Antwort", max_length=500, blank=True)
    decided_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="+"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    decided_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        verbose_name = "Kündigung"
        verbose_name_plural = "Kündigungen"
        ordering = ["-created_at"]
        constraints = [
            models.UniqueConstraint(
                fields=["membership"],
                condition=models.Q(status="pending"),
                name="kuendigung_einmal_offen",
            )
        ]

    def __str__(self) -> str:
        return f"Kündigung {self.pk} ({self.get_status_display()})"
