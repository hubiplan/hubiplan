"""Zuschüsse: Zeilenschutz wie alle Kassendaten und Prüfung, dass eine Buchung nur auf einen
Zuschuss desselben Vereins verweist. Rückweg: Prüfung und Zeilenschutz entfallen."""

from django.db import migrations

from core.rls import disable_rls_sql, enable_rls_sql


def forwards(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    schema_editor.execute(enable_rls_sql("finance_grant"))
    schema_editor.execute("""
        CREATE FUNCTION finance_booking_grant_guard() RETURNS trigger LANGUAGE plpgsql AS $$
        BEGIN
          IF NEW.grant_id IS NOT NULL AND NOT EXISTS (
              SELECT 1 FROM finance_grant
               WHERE id = NEW.grant_id AND organization_id = NEW.organization_id) THEN
            RAISE EXCEPTION 'grant scope mismatch' USING ERRCODE = '23514';
          END IF;
          RETURN NEW;
        END $$;
    """)
    schema_editor.execute("""CREATE TRIGGER finance_booking_grant_guard
        BEFORE INSERT OR UPDATE OF grant_id ON finance_booking
        FOR EACH ROW EXECUTE FUNCTION finance_booking_grant_guard()""")


def backwards(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    schema_editor.execute("DROP TRIGGER IF EXISTS finance_booking_grant_guard ON finance_booking")
    schema_editor.execute("DROP FUNCTION IF EXISTS finance_booking_grant_guard()")
    schema_editor.execute(disable_rls_sql("finance_grant"))


class Migration(migrations.Migration):
    dependencies = [("finance", "0046_zuschuesse")]

    operations = [migrations.RunPython(forwards, backwards)]
