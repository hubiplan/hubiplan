"""Online-Bezahlung: Anbieter des Vereins und Bezahlvorgänge.

Jeder Verein (auch eine Untereinheit mit eigenem Arbeitsbereich) wählt selbst einen Anbieter
und hinterlegt seine eigenen Zugangsdaten. Das Geld geht vom Anbieter direkt an den Verein;
HUBIplan legt nur den Bezahlvorgang an und fragt seinen Stand beim Anbieter ab.
"""

from __future__ import annotations

import secrets

from django.conf import settings
from django.db import models
from django.utils.translation import gettext_lazy

from core.encfields import EncryptedTextField


def new_hook_token() -> str:
    return secrets.token_urlsafe(24)


def new_public_key() -> str:
    return secrets.token_urlsafe(9)


class Provider(models.TextChoices):
    MOLLIE = "mollie", gettext_lazy("Mollie")
    STRIPE = "stripe", gettext_lazy("Stripe")
    PAYPAL = "paypal", gettext_lazy("PayPal")


class ProviderConfig(models.Model):
    """Anbieter einer Einheit. Zugangsdaten verschlüsselt, nach dem Speichern nie wieder
    ausgegeben."""

    organization = models.OneToOneField(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    provider = models.CharField("Anbieter", max_length=10, choices=Provider.choices)
    # JSON mit den Feldern des Anbieters (Schlüssel, Client-ID, Secret, Umgebung)
    credentials = EncryptedTextField("Zugangsdaten", blank=True, default="")
    active = models.BooleanField("eingeschaltet", default=False)
    account = models.ForeignKey(
        "finance.Account",
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        related_name="+",
        verbose_name="Konto in der Kasse",
    )
    fee_category = models.ForeignKey(
        "finance.Category",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="+",
        verbose_name="Kategorie für Gebühren",
    )
    live = models.BooleanField("Echtbetrieb", default=False)
    checked_at = models.DateTimeField("zuletzt geprüft", null=True, blank=True)
    check_ok = models.BooleanField("Prüfung erfolgreich", default=False)
    check_message = models.CharField("Ergebnis der Prüfung", max_length=300, blank=True)
    hook_token = models.CharField(max_length=64, unique=True, default=new_hook_token)
    # Spenden über die Webseite (öffentliche Spendenseite mit eigener Kennung)
    donations = models.BooleanField("Spenden über die Webseite", default=False, db_default=False)
    donation_category = models.ForeignKey(
        "finance.Category",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="+",
        verbose_name="Kategorie für Spenden",
    )
    donation_key = models.CharField(max_length=24, unique=True, default=new_public_key)
    updated_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="+"
    )
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Anbieter für Online-Bezahlung"
        verbose_name_plural = "Anbieter für Online-Bezahlung"

    def __str__(self) -> str:
        return self.get_provider_display()


class OnlinePayment(models.Model):
    class Status(models.TextChoices):
        OPEN = "open", gettext_lazy("offen")
        PAID = "paid", gettext_lazy("bezahlt")
        FAILED = "failed", gettext_lazy("fehlgeschlagen")
        CANCELLED = "cancelled", gettext_lazy("abgebrochen")
        EXPIRED = "expired", gettext_lazy("abgelaufen")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )

    class Kind(models.TextChoices):
        INVOICE = "invoice", gettext_lazy("Rechnung")
        DONATION = "donation", gettext_lazy("Spende")

    kind = models.CharField(
        "Art", max_length=10, choices=Kind.choices, default=Kind.INVOICE, db_default="invoice"
    )
    invoice = models.ForeignKey(
        "billing.Invoice",
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="online_payments",
    )
    # Spende: Angaben der Spenderin oder des Spenders (JSON: name, address, receipt, note)
    donor = EncryptedTextField("Angaben zur Spende", blank=True, default="")
    # Kennung für die Rückkehr auf die öffentliche Spendenseite
    public_token = models.CharField(max_length=32, blank=True, default="", db_default="")
    booking = models.OneToOneField(
        "finance.Booking",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="+",
        verbose_name="Buchung der Spende",
    )
    donation = models.OneToOneField(
        "finance.Donation",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="+",
        verbose_name="Zuwendung",
    )
    provider = models.CharField("Anbieter", max_length=10, choices=Provider.choices)
    external_id = models.CharField("Kennung beim Anbieter", max_length=100)
    checkout_url = models.TextField("Bezahlseite", blank=True)
    amount = models.DecimalField("Betrag", max_digits=12, decimal_places=2)
    live = models.BooleanField("Echtbetrieb", default=False)
    status = models.CharField("Stand", max_length=10, choices=Status.choices, default=Status.OPEN)
    fee = models.DecimalField("Gebühr", max_digits=12, decimal_places=2, null=True, blank=True)
    note = models.CharField("Hinweis", max_length=300, blank=True)
    payment = models.OneToOneField(
        "billing.Payment",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="online",
        verbose_name="Zahlung",
    )
    fee_booking = models.OneToOneField(
        "finance.Booking",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="+",
        verbose_name="Gebührenbuchung",
    )
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="+"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    paid_at = models.DateTimeField("bezahlt am", null=True, blank=True)

    class Meta:
        verbose_name = "Online-Zahlung"
        verbose_name_plural = "Online-Zahlungen"
        ordering = ["-created_at", "-pk"]
        constraints = [
            models.UniqueConstraint(
                fields=["provider", "external_id"], name="onlinepay_external_once"
            ),
            models.CheckConstraint(
                condition=models.Q(amount__gt=0), name="onlinepay_amount_positive"
            ),
            models.CheckConstraint(
                condition=models.Q(kind="donation") | models.Q(invoice__isnull=False),
                name="onlinepay_invoice_for_invoice",
            ),
        ]

    def __str__(self) -> str:
        return f"{self.get_provider_display()} {self.external_id}"
