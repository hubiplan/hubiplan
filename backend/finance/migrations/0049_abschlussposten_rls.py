"""Abschlussposten: Zeilenschutz wie alle Kassendaten. Rückweg: Zeilenschutz entfällt."""

from django.db import migrations

from core.rls import disable_rls_sql, enable_rls_sql


def forwards(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    schema_editor.execute(enable_rls_sql("finance_yearenditem"))


def backwards(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    schema_editor.execute(disable_rls_sql("finance_yearenditem"))


class Migration(migrations.Migration):
    dependencies = [("finance", "0048_abschlussposten")]

    operations = [migrations.RunPython(forwards, backwards)]
