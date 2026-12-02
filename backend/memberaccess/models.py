"""Zugang eines Kontos zu einer Mitgliedschaft.

``PortalAccess`` verknüpft ein Benutzerkonto mit einer Mitgliedschaft (oder einem
Ansprechpartner eines Organisationsmitglieds). Darüber sieht das Mitglied seine Daten im
Mitgliederbereich, und Inhaber von Ämtern in Untereinheiten bekommen die Rechte ihrer Rolle.
Fast alle Fachmodule fragen danach; deshalb liegt der Zugang direkt über den Mitgliedern
(docs/architektur.md, „Reihenfolge der Fachmodule“) und nicht im Mitgliederbereich.
"""

from __future__ import annotations

from django.conf import settings
from django.db import models


class PortalAccess(models.Model):
    organization = models.ForeignKey(
        "organizations.Organization",
        verbose_name="Verein",
        on_delete=models.CASCADE,
        related_name="+",
    )
    # Je Mitgliedschaft ein eigener Zugang; bei Organisationsmitgliedern zusätzlich einer
    # je Ansprechpartner mit Mitgliederzugang (Konzept juristische Personen, J5)
    membership = models.ForeignKey(
        "members.Membership", on_delete=models.CASCADE, related_name="portal_accesses"
    )
    contact_person = models.ForeignKey(
        "members.ContactPerson",
        verbose_name="Ansprechpartner",
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="portal_accesses",
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="portal_accesses"
    )
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name="+"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Zugang"
        verbose_name_plural = "Zugänge"
        # Tabelle aus der Zeit im Bereich ``portal`` (Umzug ohne Datenänderung)
        db_table = "portal_portalaccess"
        constraints = [
            models.UniqueConstraint(
                fields=["membership"],
                condition=models.Q(contact_person__isnull=True),
                name="zugang_einmal_je_mitgliedschaft",
            ),
            models.UniqueConstraint(
                fields=["contact_person"],
                condition=models.Q(contact_person__isnull=False),
                name="zugang_einmal_je_ansprechpartner",
            ),
        ]

    def __str__(self) -> str:
        return f"Zugang {self.user} → Mitgliedschaft {self.membership_id}"
