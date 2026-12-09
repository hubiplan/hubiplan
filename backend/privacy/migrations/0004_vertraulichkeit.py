"""Verpflichtung auf Vertraulichkeit je Person und Verein, abschaltbar je Rolle; Zeilenschutz.

Rückweg: Tabelle und Feld entfernen (die Bestätigungen gehen dabei verloren).
"""

import django.db.models.deletion
from django.conf import settings
from django.db import migrations, models

from core.rls import ORG, disable_rls_sql, enable_policy_sql

TABLE = "privacy_confidentialitypledge"


def rls(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(enable_policy_sql(TABLE, f"organization_id = {ORG}"))


def no_rls(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(disable_rls_sql(TABLE))


class Migration(migrations.Migration):
    dependencies = [
        ("privacy", "0003_datenschutzkonzept_fassungen"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.AddField(
            model_name="privacysettings",
            name="pledge_off_roles",
            field=models.JSONField(blank=True, db_default=[], default=list),
        ),
        migrations.CreateModel(
            name="ConfidentialityPledge",
            fields=[
                (
                    "id",
                    models.BigAutoField(
                        auto_created=True, primary_key=True, serialize=False, verbose_name="ID"
                    ),
                ),
                ("confirmed_at", models.DateTimeField()),
                ("text_version", models.PositiveSmallIntegerField(default=1)),
                (
                    "organization",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="+",
                        to="organizations.organization",
                    ),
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
        ),
        migrations.AddConstraint(
            model_name="confidentialitypledge",
            constraint=models.UniqueConstraint(
                fields=("organization", "user"), name="privacy_pledge_unique"
            ),
        ),
        migrations.RunPython(rls, no_rls),
    ]
