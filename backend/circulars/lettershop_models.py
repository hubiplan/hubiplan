"""Briefversand über einen Dienstleister (Lettershop): Zugang je Einheit und Aufträge."""

from __future__ import annotations

from django.conf import settings
from django.db import models
from django.utils.translation import gettext_lazy

from core.encfields import EncryptedTextField


class LetterService(models.Model):
    """Zugang zum Briefdienstleister einer Einheit. Der Schlüssel ist verschlüsselt und wird
    nach dem Speichern nie wieder ausgegeben."""

    class Provider(models.TextChoices):
        LETTERXPRESS = "letterxpress", gettext_lazy("LetterXpress")

    organization = models.OneToOneField(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    provider = models.CharField(
        "Anbieter", max_length=20, choices=Provider.choices, default=Provider.LETTERXPRESS
    )
    username = models.CharField("Benutzername", max_length=100, blank=True)
    api_key = EncryptedTextField("API-Schlüssel", blank=True, default="")
    # Testbetrieb: Aufträge landen beim Anbieter im Warenkorb statt im Druck
    live = models.BooleanField("Echtbetrieb", default=False)
    color = models.BooleanField("farbig drucken", default=False)
    duplex = models.BooleanField("beidseitig drucken", default=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Briefdienstleister"
        verbose_name_plural = "Briefdienstleister"

    def __str__(self) -> str:
        return f"{self.get_provider_display()} ({self.organization_id})"


class LetterJob(models.Model):
    """Ein Brief eines Rundschreibens, beim Dienstleister eingereicht."""

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    circular = models.ForeignKey(
        "circulars.Circular", on_delete=models.CASCADE, related_name="letter_jobs"
    )
    recipient = models.OneToOneField(
        "circulars.CircularRecipient", on_delete=models.CASCADE, related_name="letter_job"
    )
    job_id = models.CharField("Auftragsnummer", max_length=50)
    price = models.DecimalField("Preis (netto)", max_digits=8, decimal_places=2, null=True)
    live = models.BooleanField("Echtbetrieb", default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name="+"
    )

    class Meta:
        verbose_name = "Briefauftrag"
        verbose_name_plural = "Briefaufträge"
        ordering = ["pk"]

    def __str__(self) -> str:
        return f"Brief {self.job_id}"
