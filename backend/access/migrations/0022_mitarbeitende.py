"""Mitarbeitende: Rollenart Amt/Tätigkeit, Beschäftigung, Rollen aus einer Beschäftigung.

Zeilenschutz wie bei den Rollenzuordnungen: die eigene Einheit, dazu die eigene Beschäftigung
(``user_id``). Rückweg: Tabelle und Felder entfallen; vorhandene Rollen bleiben Ämter.
"""

import core.encfields
import django.db.models.deletion
import django.utils.timezone
from django.conf import settings
from django.db import migrations, models

from core.rls import USER, disable_rls_sql, enable_rls_sql


def rls(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(enable_rls_sql("access_employment", f"user_id = {USER}"))


def no_rls(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(disable_rls_sql("access_employment"))


class Migration(migrations.Migration):

    dependencies = [
        ("access", "0021_fruehere_codes_nachziehen"),
        ("members", "0040_fassung_ehrungen"),
        ("organizations", "0085_vereinssuche_schalter"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.AddField(
            model_name="role",
            name="kind",
            field=models.CharField(
                choices=[("office", "Amt"), ("activity", "Tätigkeit")],
                db_default="office",
                default="office",
                max_length=10,
                verbose_name="Art",
            ),
        ),
        migrations.CreateModel(
            name="Employment",
            fields=[
                (
                    "id",
                    models.BigAutoField(
                        auto_created=True,
                        primary_key=True,
                        serialize=False,
                        verbose_name="ID",
                    ),
                ),
                (
                    "version",
                    models.PositiveIntegerField(
                        db_default=1, default=1, editable=False, verbose_name="Fassung"
                    ),
                ),
                (
                    "first_name",
                    core.encfields.EncryptedCharField(
                        max_length=150, strict=True, verbose_name="Vorname"
                    ),
                ),
                (
                    "last_name",
                    core.encfields.EncryptedCharField(
                        max_length=150, strict=True, verbose_name="Name"
                    ),
                ),
                (
                    "activity",
                    models.CharField(max_length=100, verbose_name="Tätigkeit"),
                ),
                (
                    "kind",
                    models.CharField(
                        choices=[
                            ("employed", "angestellt"),
                            ("minijob", "Minijob"),
                            ("fee", "Honorarkraft"),
                            ("volunteer", "Freiwilligendienst"),
                            ("external", "extern beauftragt"),
                        ],
                        default="employed",
                        max_length=10,
                        verbose_name="Art",
                    ),
                ),
                (
                    "phone",
                    core.encfields.EncryptedCharField(
                        blank=True,
                        max_length=40,
                        strict=True,
                        verbose_name="Telefon (dienstlich)",
                    ),
                ),
                (
                    "valid_from",
                    models.DateField(
                        default=django.utils.timezone.localdate, verbose_name="von"
                    ),
                ),
                (
                    "valid_until",
                    models.DateField(blank=True, null=True, verbose_name="bis"),
                ),
                (
                    "reduced_at",
                    models.DateTimeField(blank=True, editable=False, null=True),
                ),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                (
                    "organization",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="employments",
                        to="organizations.organization",
                    ),
                ),
                (
                    "person",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="employments",
                        to="members.person",
                    ),
                ),
                (
                    "user",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="employments",
                        to=settings.AUTH_USER_MODEL,
                    ),
                ),
            ],
            options={
                "verbose_name": "Beschäftigung",
                "verbose_name_plural": "Beschäftigungen",
                "ordering": ["-valid_from", "pk"],
            },
        ),
        migrations.AddField(
            model_name="roleassignment",
            name="employment",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.SET_NULL,
                related_name="assignments",
                to="access.employment",
                verbose_name="Beschäftigung",
            ),
        ),
        migrations.AddIndex(
            model_name="employment",
            index=models.Index(
                fields=["organization", "valid_until"],
                name="access_empl_organiz_7d6bae_idx",
            ),
        ),
        migrations.RunPython(rls, no_rls),
    ]
