"""Helferschichten: Eine eingeteilte Beschäftigung gehört zur Einheit des Plans.

Rückweg: Prüfung entfällt.
"""

from django.db import migrations

TABLE = "helpers_shiftassignment"


def guard(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    schema_editor.execute("""
        CREATE FUNCTION helpers_staff_guard() RETURNS trigger LANGUAGE plpgsql AS $$
        BEGIN
          IF NEW.employment_id IS NOT NULL AND NOT EXISTS (
              SELECT 1 FROM access_employment
               WHERE id = NEW.employment_id AND organization_id = NEW.organization_id) THEN
            RAISE EXCEPTION 'helpers scope mismatch' USING ERRCODE = '23514';
          END IF;
          RETURN NEW;
        END $$;
    """)
    schema_editor.execute(f"""CREATE TRIGGER helpers_staff_guard BEFORE INSERT OR UPDATE
        ON {TABLE} FOR EACH ROW EXECUTE FUNCTION helpers_staff_guard()""")


def no_guard(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    schema_editor.execute(f"DROP TRIGGER IF EXISTS helpers_staff_guard ON {TABLE}")
    schema_editor.execute("DROP FUNCTION IF EXISTS helpers_staff_guard()")


class Migration(migrations.Migration):
    dependencies = [
        ("helpers", "0005_leitung_mitarbeitende"),
        ("access", "0022_mitarbeitende"),
    ]

    operations = [migrations.RunPython(guard, no_guard)]
