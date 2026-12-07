"""Kasse: Abschlussposten für die Bilanz (Lückenliste 06.12.2026, Nr. 9).

Das Kassenbuch zählt Zahlungen. Für die Bilanz zum Jahresende kommen Posten hinzu, die keine
Zahlung sind: Rückstellungen (Kosten des Jahres, die erst später bezahlt werden, etwa die
Prüfung des Abschlusses), aktive Rechnungsabgrenzung (im Jahr bezahlt, betrifft aber das
nächste, etwa die Versicherung für das Folgejahr) und passive Rechnungsabgrenzung (im Jahr
eingenommen, gehört aber zum nächsten, etwa vorausbezahlte Beiträge). Jeder Posten gilt zum
Ende seines Geschäftsjahres und wird im Folgejahr aufgelöst (finance/balance_sheet.py).
"""

from __future__ import annotations

from django.db import models
from django.utils.translation import gettext_lazy

from .base import TaxArea


class YearEndItem(models.Model):
    class Kind(models.TextChoices):
        PROVISION = "provision", gettext_lazy("Rückstellung")
        PREPAID = "prepaid", gettext_lazy("aktive Rechnungsabgrenzung")
        DEFERRED = "deferred", gettext_lazy("passive Rechnungsabgrenzung")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    year = models.PositiveIntegerField("Geschäftsjahr")
    kind = models.CharField("Art", max_length=10, choices=Kind.choices)
    text = models.CharField("Bezeichnung", max_length=200)
    amount = models.DecimalField("Betrag", max_digits=12, decimal_places=2)
    tax_area = models.CharField(
        "steuerlicher Bereich", max_length=10, choices=TaxArea.choices, blank=True
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Abschlussposten"
        verbose_name_plural = "Abschlussposten"
        ordering = ["year", "kind", "text", "pk"]
        indexes = [models.Index(fields=["organization", "year"], name="abschlussposten_jahr")]
        constraints = [
            models.CheckConstraint(
                condition=models.Q(amount__gt=0), name="abschlussposten_betrag_positiv"
            )
        ]

    def __str__(self) -> str:
        return f"{self.get_kind_display()} {self.year}: {self.text}"
