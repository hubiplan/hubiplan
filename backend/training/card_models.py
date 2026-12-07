"""Zehner- und Punktekarten (Modul „Punktekarten“, docs/training.md).

- ``CardType``: eine Kartenart des Vereins, z. B. „Zehnerkarte Schießstand“ mit Preis, Zahl der
  Einheiten, Gültigkeit in Monaten ab Verkauf und wofür sie gilt: jedes Training, eine
  Trainingsgruppe oder eine Art von Termin.
- ``PunchCard``: eine verkaufte Karte eines Mitglieds, per Rechnung oder bar bezahlt. Einheiten,
  Preis und Ablauf werden beim Verkauf festgehalten; spätere Änderungen der Kartenart ändern sie
  nicht.
- ``Stamp``: ein Stempel auf einer Karte, von selbst bei der Anwesenheit (auch per QR-Code) oder
  von Hand. Stempel werden nicht gelöscht, sondern zurückgenommen; der Verlauf bleibt sichtbar.
"""

from django.conf import settings
from django.db import models
from django.db.models import Q
from django.utils.translation import gettext_lazy as _


class CardType(models.Model):
    class Scope(models.TextChoices):
        ANY = "any", _("jedes Training")
        GROUP = "group", _("eine Trainingsgruppe")
        KIND = "kind", _("eine Art von Termin")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    name = models.CharField(_("Bezeichnung"), max_length=100)
    price = models.DecimalField(_("Preis"), max_digits=10, decimal_places=2)
    units = models.PositiveSmallIntegerField(_("Einheiten"))
    # Gültig so viele Monate ab Verkauf; leer: ohne Ablauf
    valid_months = models.PositiveSmallIntegerField(
        _("Gültigkeit in Monaten"), null=True, blank=True
    )
    scope = models.CharField(max_length=5, choices=Scope.choices, default=Scope.ANY)
    group = models.ForeignKey(
        "training.TrainingGroup",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="+",
    )
    kind = models.CharField(max_length=12, blank=True)
    # Einnahme-Kategorie für den Verkauf (Rechnung oder Kasse)
    category = models.ForeignKey(
        "finance.Category", null=True, blank=True, on_delete=models.SET_NULL, related_name="+"
    )
    active = models.BooleanField(_("im Verkauf"), default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-active", "name", "pk"]
        indexes = [models.Index(fields=["organization", "active"])]

    def __str__(self):
        return f"card type {self.pk}"


class PunchCard(models.Model):
    class Payment(models.TextChoices):
        INVOICE = "invoice", _("per Rechnung")
        CASH = "cash", _("bar")
        FREE = "free", _("ohne Bezahlung")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    card_type = models.ForeignKey(CardType, on_delete=models.PROTECT, related_name="cards")
    membership = models.ForeignKey("members.Membership", on_delete=models.CASCADE, related_name="+")
    units = models.PositiveSmallIntegerField(_("Einheiten"))
    price = models.DecimalField(_("Preis"), max_digits=10, decimal_places=2)
    sold_on = models.DateField(_("verkauft am"))
    valid_until = models.DateField(_("gültig bis"), null=True, blank=True)
    payment = models.CharField(max_length=7, choices=Payment.choices)
    invoice = models.ForeignKey(
        "billing.Invoice", null=True, blank=True, on_delete=models.SET_NULL, related_name="+"
    )
    booking = models.ForeignKey(
        "finance.Booking", null=True, blank=True, on_delete=models.SET_NULL, related_name="+"
    )
    note = models.CharField(_("Notiz"), max_length=200, blank=True)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="+"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-sold_on", "-pk"]
        indexes = [
            models.Index(fields=["organization", "membership"]),
            models.Index(fields=["organization", "valid_until"]),
        ]

    def __str__(self):
        return f"punch card {self.pk}"


class Stamp(models.Model):
    class Source(models.TextChoices):
        AUTO = "auto", _("bei der Anwesenheit")
        HAND = "hand", _("von Hand")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    card = models.ForeignKey(PunchCard, on_delete=models.CASCADE, related_name="stamps")
    date = models.DateField(_("Tag"))
    session = models.ForeignKey(
        "training.TrainingSession",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="+",
    )
    # Von selbst gestempelt: Anwesenheit, deren Austragen den Stempel zurücknimmt
    attendance = models.ForeignKey(
        "training.Attendance",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="+",
    )
    source = models.CharField(max_length=4, choices=Source.choices, default=Source.HAND)
    note = models.CharField(_("Notiz"), max_length=200, blank=True)
    cancelled_at = models.DateTimeField(null=True, blank=True)
    cancelled_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="+"
    )
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="+"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-date", "-pk"]
        constraints = [
            models.UniqueConstraint(
                fields=["attendance"],
                condition=Q(attendance__isnull=False, cancelled_at__isnull=True),
                name="training_stamp_once_per_attendance",
            )
        ]
        indexes = [models.Index(fields=["organization", "card"])]

    def __str__(self):
        return f"stamp {self.pk}"
