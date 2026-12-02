"""Der Anfrageschlüssel (Schutz gegen doppeltes Absenden) zieht aus ``changes`` hierher um.

Die Tabelle ``changes_requestkey`` bleibt, wie sie ist (``db_table``); nur der Modellstand
wechselt den Bereich. ``changes/0005`` nimmt das Modell dort aus dem Stand.
"""

import django.db.models.deletion
import django.utils.timezone
from django.conf import settings
from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("core", "0043_rls_bankanbindung"),
        ("changes", "0004_anfrageschluessel_pruefsumme"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.SeparateDatabaseAndState(
            state_operations=[
                migrations.CreateModel(
                    name="RequestKey",
                    fields=[
                        ("key", models.UUIDField(primary_key=True, serialize=False)),
                        ("scope", models.CharField(max_length=50)),
                        ("fingerprint", models.CharField(blank=True, default="", max_length=64)),
                        ("result", models.JSONField(default=dict)),
                        (
                            "created_at",
                            models.DateTimeField(db_index=True, default=django.utils.timezone.now),
                        ),
                        (
                            "user",
                            models.ForeignKey(
                                on_delete=django.db.models.deletion.CASCADE,
                                related_name="+",
                                to=settings.AUTH_USER_MODEL,
                            ),
                        ),
                    ],
                    options={
                        "verbose_name": "Anfrageschlüssel",
                        "verbose_name_plural": "Anfrageschlüssel",
                        "db_table": "changes_requestkey",
                    },
                ),
            ],
            database_operations=[],
        ),
    ]
