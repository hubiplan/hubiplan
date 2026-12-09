"""Freigegebene Fassungen des Datenschutzkonzepts, mit Zeilenschutz je Einheit.

Rückweg: Tabelle entfernen (die freigegebenen PDFs gehen dabei verloren).
"""

import django.db.models.deletion
from django.conf import settings
from django.db import migrations, models

from core.rls import ORG, disable_rls_sql, enable_policy_sql

TABLE = "privacy_conceptversion"


def rls(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(enable_policy_sql(TABLE, f"organization_id = {ORG}"))


def no_rls(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(disable_rls_sql(TABLE))


class Migration(migrations.Migration):
    dependencies = [
        ("privacy", "0002_rls_rechte"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.CreateModel(
            name="ConceptVersion",
            fields=[
                (
                    "id",
                    models.BigAutoField(
                        auto_created=True, primary_key=True, serialize=False, verbose_name="ID"
                    ),
                ),
                ("number", models.PositiveIntegerField()),
                ("fingerprint", models.CharField(max_length=64)),
                ("approved_at", models.DateTimeField()),
                ("approved_by_name", models.CharField(max_length=200)),
                ("pdf", models.BinaryField()),
                ("checksum", models.CharField(max_length=64)),
                (
                    "approved_by",
                    models.ForeignKey(
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="+",
                        to=settings.AUTH_USER_MODEL,
                    ),
                ),
                (
                    "organization",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="+",
                        to="organizations.organization",
                    ),
                ),
            ],
            options={"ordering": ["-number"]},
        ),
        migrations.AddConstraint(
            model_name="conceptversion",
            constraint=models.UniqueConstraint(
                fields=("organization", "number"), name="privacy_concept_number_unique"
            ),
        ),
        migrations.RunPython(rls, no_rls),
    ]
