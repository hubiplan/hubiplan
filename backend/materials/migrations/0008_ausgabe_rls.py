"""Ausgabe und Wartung: gleiche Zeilensicherheit und Bereichsprüfung wie das übrige Material."""

from django.db import migrations

from core.rls import ORG, disable_rls_sql, enable_policy_sql

TABLES = ("materialloan", "materialmaintenance")


def forwards(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    dept = "NULLIF(current_setting('app.todo_department_id', true), '')::bigint"
    for name in TABLES:
        schema_editor.execute(
            enable_policy_sql(
                f"materials_{name}",
                f"organization_id = {ORG} AND department_id IS NOT DISTINCT FROM {dept}",
            )
        )
        schema_editor.execute(
            f"""CREATE TRIGGER material_scope_guard BEFORE INSERT OR UPDATE
            ON materials_{name} FOR EACH ROW EXECUTE FUNCTION material_scope_guard()"""
        )


def backwards(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    for name in TABLES:
        schema_editor.execute(f"DROP TRIGGER IF EXISTS material_scope_guard ON materials_{name}")
        schema_editor.execute(disable_rls_sql(f"materials_{name}"))


class Migration(migrations.Migration):
    dependencies = [("materials", "0007_ausgabe_und_wartung")]
    operations = [migrations.RunPython(forwards, backwards)]
