"""Geheimnisse mit dem MFA-Schlüssel mit dem ersten Schlüssel aus MFA_ENCRYPTION_KEYS neu
verschlüsseln: 2FA, Nextcloud, Fremdkalender, Facebook/Instagram (je Zweck, enc2)."""

from django.apps import apps
from django.core.management.base import BaseCommand
from django.db import transaction

from accounts.zweckschluessel import umschluesseln
from core.tenancy import rls_bypass


class Command(BaseCommand):
    help = "Verschlüsselt alle Geheimnisse mit dem MFA-Schlüssel neu (MFA_ENCRYPTION_KEYS=neu,alt)."

    def handle(self, *args, **options):
        with transaction.atomic(), rls_bypass():
            changed = umschluesseln(apps.get_model, nur_alte=False)
        self.stdout.write(f"{changed} Einträge neu verschlüsselt.")
