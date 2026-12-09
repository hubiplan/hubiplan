"""Verweise auf Geschäftspartner zeigen auf ``partners`` (nur Modellstand, Tabelle bleibt)."""

import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("music", "0024_fassung"),
        ("partners", "0001_partner_aus_billing"),
    ]

    operations = [
        migrations.SeparateDatabaseAndState(
            state_operations=[
                migrations.AlterField(
                    model_name="performance",
                    name="customer",
                    field=models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.PROTECT,
                        to="partners.businesspartner",
                    ),
                ),
            ],
            database_operations=[],
        ),
    ]
