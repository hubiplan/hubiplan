"""Verweise auf den Zugang zeigen auf ``memberaccess`` (nur Modellstand, Tabelle bleibt)."""

import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("todos", "0018_heute_berlin"),
        ("memberaccess", "0001_zugang_aus_portal"),
    ]

    operations = [
        migrations.SeparateDatabaseAndState(
            state_operations=[
                migrations.AlterField(
                    model_name="todoportalpublication",
                    name="claimed_by",
                    field=models.ForeignKey(
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="claimed_tasks",
                        to="memberaccess.portalaccess",
                    ),
                ),
                migrations.AlterField(
                    model_name="todoportalgrant",
                    name="access",
                    field=models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="task_grants",
                        to="memberaccess.portalaccess",
                    ),
                ),
            ],
            database_operations=[],
        ),
    ]
