"""Unterauftragsverarbeiter des Betreibers (Plattform › Datenschutz). Rückweg: Feld entfernen."""

from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [("privacy", "0004_vertraulichkeit")]

    operations = [
        migrations.AddField(
            model_name="privacysettings",
            name="subprocessors",
            field=models.TextField(blank=True, default="", db_default=""),
        ),
    ]
