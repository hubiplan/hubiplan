"""Verweise auf Geschäftspartner zeigen auf ``partners`` (nur Modellstand, Tabelle bleibt)."""

import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("finance", "0050_bankzugang_erinnerung"),
        ("partners", "0001_partner_aus_billing"),
    ]

    operations = [
        migrations.SeparateDatabaseAndState(
            state_operations=[
                migrations.AlterField(
                    model_name="bankline",
                    name="partner",
                    field=models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="+",
                        to="partners.businesspartner",
                        verbose_name="Geschäftspartner",
                    ),
                ),
                migrations.AlterField(
                    model_name="booking",
                    name="partner",
                    field=models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="+",
                        to="partners.businesspartner",
                        verbose_name="Geschäftspartner",
                    ),
                ),
                migrations.AlterField(
                    model_name="cashreceipt",
                    name="partner",
                    field=models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="+",
                        to="partners.businesspartner",
                        verbose_name="Geschäftspartner",
                    ),
                ),
                migrations.AlterField(
                    model_name="donation",
                    name="partner",
                    field=models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="+",
                        to="partners.businesspartner",
                        verbose_name="Geschäftspartner",
                    ),
                ),
            ],
            database_operations=[],
        ),
    ]
