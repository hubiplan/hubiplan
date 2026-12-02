"""Verweis auf den Zugang zeigt auf ``memberaccess`` (nur Modellstand, Tabelle bleibt)."""

import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("events", "0020_abo_klartextschluessel_aus_modell"),
        ("memberaccess", "0001_zugang_aus_portal"),
    ]

    operations = [
        migrations.SeparateDatabaseAndState(
            state_operations=[
                migrations.AlterField(
                    model_name="personalcalendar",
                    name="access",
                    field=models.OneToOneField(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="calendar_feed",
                        to="memberaccess.portalaccess",
                    ),
                ),
            ],
            database_operations=[],
        ),
    ]
