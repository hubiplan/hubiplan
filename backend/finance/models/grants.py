"""Kasse: Zuschüsse und Fördermittel (Lückenliste 06.12.2026, Nr. 8).

Ein Zuschuss durchläuft Antrag, Bescheid und Verwendungsnachweis. Das Geld selbst bleibt in
normalen Buchungen: Einnahmen mit diesem Zuschuss sind Auszahlungen des Geldgebers, Ausgaben
mit diesem Zuschuss seine Verwendung. Daraus entsteht der zahlenmäßige Verwendungsnachweis.
"""

from __future__ import annotations

from django.db import models
from django.utils.translation import gettext_lazy


class Grant(models.Model):
    class Status(models.TextChoices):
        PLANNED = "planned", gettext_lazy("geplant")
        APPLIED = "applied", gettext_lazy("beantragt")
        GRANTED = "granted", gettext_lazy("bewilligt")
        REJECTED = "rejected", gettext_lazy("abgelehnt")
        PROVEN = "proven", gettext_lazy("nachgewiesen")
        CLOSED = "closed", gettext_lazy("abgeschlossen")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    name = models.CharField("Vorhaben", max_length=200)
    funder = models.CharField("Geldgeber", max_length=200)
    # Aktenzeichen oder Förderkennzeichen des Geldgebers
    file_number = models.CharField("Aktenzeichen", max_length=100, blank=True)
    purpose = models.TextField("Zweck", max_length=2000, blank=True)
    status = models.CharField(
        "Stand", max_length=10, choices=Status.choices, default=Status.PLANNED
    )
    amount_requested = models.DecimalField(
        "Beantragt", max_digits=12, decimal_places=2, null=True, blank=True
    )
    amount_granted = models.DecimalField(
        "Bewilligt", max_digits=12, decimal_places=2, null=True, blank=True
    )
    # Eigenanteil, den der Verein laut Antrag selbst trägt
    own_share = models.DecimalField(
        "Eigenanteil", max_digits=12, decimal_places=2, null=True, blank=True
    )
    apply_until = models.DateField("Antragsfrist", null=True, blank=True)
    applied_on = models.DateField("Beantragt am", null=True, blank=True)
    decided_on = models.DateField("Bescheid vom", null=True, blank=True)
    period_from = models.DateField("Förderzeitraum ab", null=True, blank=True)
    period_until = models.DateField("Förderzeitraum bis", null=True, blank=True)
    proof_due = models.DateField("Verwendungsnachweis bis", null=True, blank=True)
    proof_sent_on = models.DateField("Nachweis eingereicht am", null=True, blank=True)
    note = models.TextField("Notiz", max_length=2000, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Zuschuss"
        verbose_name_plural = "Zuschüsse"
        ordering = ["-created_at", "-pk"]

    def __str__(self) -> str:
        return f"{self.name} ({self.funder})"
