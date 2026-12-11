# Unterschriftsschlüssel der ID-Token einmal auf RSA 4096 anheben (bisher 2048). Der alte
# Schlüssel bleibt in der Schlüsselliste, damit angebundene Dienste laufende Token prüfen.

from django.db import migrations


def forwards(apps, schema_editor):
    from oidc import keys

    keys.upgrade_key_size()


class Migration(migrations.Migration):
    dependencies = [
        ("oidc", "0012_fehler_gemeldet"),
    ]

    operations = [migrations.RunPython(forwards, migrations.RunPython.noop)]
