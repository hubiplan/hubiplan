"""Fahrgemeinschaften zu Terminen (Lückenliste 06.12.2026, Nr. 15; Modul „rides“).

Ein Mitglied bietet zu einem Termin eine Mitfahrt an (Plätze, Treffpunkt, Abfahrt), andere
fahren mit oder melden, dass sie eine Mitfahrt suchen. Nur zu Terminen des eigenen Vereins
(nicht zu weitergegebenen Terminen des Dachverbands). Bei Serienterminen gilt
eine Fahrt für den Tag (``date``) der Wiederholung.
"""

from __future__ import annotations

from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models

MAX_SEATS = 8


class Ride(models.Model):
    """Angebot: Fahrerin oder Fahrer nimmt bis zu ``seats`` Personen mit."""

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    event = models.ForeignKey("events.Event", on_delete=models.CASCADE, related_name="rides")
    date = models.DateField("Tag")
    driver = models.ForeignKey(
        "members.Membership", on_delete=models.CASCADE, related_name="+", verbose_name="Fahrer"
    )
    seats = models.PositiveSmallIntegerField(
        "Freie Plätze", validators=[MinValueValidator(1), MaxValueValidator(MAX_SEATS)]
    )
    meeting_point = models.CharField("Treffpunkt", max_length=200, blank=True)
    departs_at = models.TimeField("Abfahrt", null=True, blank=True)
    note = models.CharField("Hinweis", max_length=300, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Fahrgemeinschaft"
        verbose_name_plural = "Fahrgemeinschaften"
        ordering = ["departs_at", "pk"]
        constraints = [
            models.UniqueConstraint(
                fields=["event", "date", "driver"], name="fahrt_einmal_je_fahrer"
            )
        ]

    def __str__(self) -> str:
        return f"Fahrt zu {self.event} am {self.date:%d.%m.%Y}"


class RidePassenger(models.Model):
    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    ride = models.ForeignKey(Ride, on_delete=models.CASCADE, related_name="passengers")
    membership = models.ForeignKey("members.Membership", on_delete=models.CASCADE, related_name="+")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Mitfahrt"
        verbose_name_plural = "Mitfahrten"
        ordering = ["created_at", "pk"]
        constraints = [
            models.UniqueConstraint(fields=["ride", "membership"], name="mitfahrt_einmal")
        ]

    def __str__(self) -> str:
        return f"Mitfahrt bei {self.ride}"


class RideRequest(models.Model):
    """Gesuch: Mitglied sucht eine Mitfahrt zum Termin."""

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    event = models.ForeignKey(
        "events.Event", on_delete=models.CASCADE, related_name="ride_requests"
    )
    date = models.DateField("Tag")
    membership = models.ForeignKey("members.Membership", on_delete=models.CASCADE, related_name="+")
    place = models.CharField("Abfahrtsort", max_length=200, blank=True)
    note = models.CharField("Hinweis", max_length=300, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Mitfahrgesuch"
        verbose_name_plural = "Mitfahrgesuche"
        ordering = ["created_at", "pk"]
        constraints = [
            models.UniqueConstraint(
                fields=["event", "date", "membership"], name="gesuch_einmal_je_mitglied"
            )
        ]

    def __str__(self) -> str:
        return f"Mitfahrgesuch zu {self.event} am {self.date:%d.%m.%Y}"
