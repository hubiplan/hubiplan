"""Sicherheitsprüfung 06.12.2026, M-01 (Gesamtaudit 15.11., OPS-18 Stufe 2): Geheimnisse mit
dem MFA-Schlüssel vom gemeinsamen Schlüssel (enc1) auf den Schlüssel ihres Zwecks (enc2)
umschlüsseln. Rückweg: Die Fassung davor liest enc2 schon; deshalb nichts zurückzuschreiben."""

from django.db import migrations


def umschluesseln(apps, schema_editor):
    from accounts.zweckschluessel import umschluesseln as alle
    from core.tenancy import rls_bypass

    with rls_bypass():
        alle(apps.get_model, nur_alte=True)


class Migration(migrations.Migration):
    dependencies = [
        ("accounts", "0021_einladung_adresse_bestaetigt"),
        ("mfa", "0003_authenticator_type_uniq"),
        ("oidc", "0012_fehler_gemeldet"),
        ("events", "0021_zugang_aus_memberaccess"),
        ("website", "0063_eigene_designs"),
    ]

    operations = [migrations.RunPython(umschluesseln, migrations.RunPython.noop)]
