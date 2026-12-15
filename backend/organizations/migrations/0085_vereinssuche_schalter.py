"""Plattform-Einstellung „Vereinssuche anbieten“ (Sicherheitsprüfung 15.12.2026, N-4).

Standard an, wie bisher. Rückweg: Spalte entfällt; die vorige Fassung kennt sie nicht und zeigt
die Vereinssuche wieder immer.
"""

from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [("organizations", "0084_modul_auftritte")]

    operations = [
        migrations.AddField(
            model_name="platformsettings",
            name="directory_enabled",
            field=models.BooleanField(
                db_default=True, default=True, verbose_name="Vereinssuche anbieten"
            ),
        ),
    ]
