"""Verzehrkonto (Modul „Verzehrkonto“, docs/verzehrkonto.md).

Getränke und Speisen im Vereinsheim oder auf Festen gehen als Strich auf das Konto eines
Mitglieds und werden später gesammelt per Rechnung abgerechnet. Es gibt keinen Barverkauf und
keine Bons; HUBIplan ist damit keine Registrierkasse.

- ``TabSettings``: Obergrenze je Konto und Einnahme-Kategorie der Rechnungen.
- ``TabItem``: ein Artikel mit Preis und Steuersatz, z. B. „Pils 0,3 l“.
- ``TabEntry``: ein Strich (Menge × Artikel) auf dem Konto eines Mitglieds. Bezeichnung, Preis
  und Steuersatz werden beim Eintragen festgehalten. Striche werden nicht gelöscht, sondern
  zurückgenommen; abgerechnete Striche zeigen auf ihre Rechnung.
"""

from django.conf import settings
from django.db import models
from django.utils.translation import gettext_lazy as _

from finance.models import VatRate

MAX_QUANTITY = 50


class TabSettings(models.Model):
    organization = models.OneToOneField(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    # Höchstens so viel Offenes je Konto (leer: ohne Grenze)
    limit = models.DecimalField(
        _("Obergrenze je Konto"), max_digits=10, decimal_places=2, null=True, blank=True
    )
    # Einnahme-Kategorie der Rechnungen (leer: die der Rechnungen allgemein)
    category = models.ForeignKey(
        "finance.Category", null=True, blank=True, on_delete=models.SET_NULL, related_name="+"
    )
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"tab settings {self.pk}"


class TabItem(models.Model):
    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    name = models.CharField(_("Bezeichnung"), max_length=100)
    price = models.DecimalField(_("Preis"), max_digits=8, decimal_places=2)
    vat_rate = models.CharField(
        _("Steuersatz"), max_length=6, choices=VatRate.choices, default=VatRate.STANDARD
    )
    position = models.PositiveSmallIntegerField(default=0)
    active = models.BooleanField(_("im Angebot"), default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-active", "position", "name", "pk"]
        indexes = [models.Index(fields=["organization", "active"])]

    def __str__(self):
        return f"tab item {self.pk}"


class TabEntry(models.Model):
    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    membership = models.ForeignKey("members.Membership", on_delete=models.CASCADE, related_name="+")
    item = models.ForeignKey(
        TabItem, null=True, blank=True, on_delete=models.SET_NULL, related_name="entries"
    )
    name = models.CharField(_("Bezeichnung"), max_length=100)
    price = models.DecimalField(_("Preis"), max_digits=8, decimal_places=2)
    vat_rate = models.CharField(max_length=6, choices=VatRate.choices, blank=True)
    quantity = models.PositiveSmallIntegerField(_("Menge"), default=1)
    day = models.DateField(_("Tag"))
    # Fest oder Termin, an dem gezapft wurde (nur zur Übersicht)
    event = models.ForeignKey(
        "events.Event", null=True, blank=True, on_delete=models.SET_NULL, related_name="+"
    )
    invoice = models.ForeignKey(
        "billing.Invoice", null=True, blank=True, on_delete=models.SET_NULL, related_name="+"
    )
    cancelled_at = models.DateTimeField(null=True, blank=True)
    cancelled_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="+"
    )
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="+"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-day", "-pk"]
        indexes = [
            models.Index(fields=["organization", "membership"]),
            models.Index(fields=["organization", "invoice"]),
            models.Index(fields=["organization", "day"]),
        ]

    def __str__(self):
        return f"tab entry {self.pk}"

    @property
    def total(self):
        return self.price * self.quantity
