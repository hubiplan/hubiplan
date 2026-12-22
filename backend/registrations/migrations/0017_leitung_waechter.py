"""Kursleitung: Zeilenschutz je Einheit und Prüfung, dass Kurs, Mitglied und Beschäftigung zur
Einheit gehören. Rückweg: Schutz und Prüfung aufheben.
"""

from django.db import migrations

from core.rls import ORG, disable_rls_sql, enable_policy_sql

TABLE = "registrations_courseleader"


def guard(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    schema_editor.execute(enable_policy_sql(TABLE, f"organization_id = {ORG}"))
    schema_editor.execute("""
        CREATE FUNCTION registration_leader_guard() RETURNS trigger LANGUAGE plpgsql AS $$
        BEGIN
          IF NOT EXISTS (
              SELECT 1 FROM registrations_registrationsetup
               WHERE id = NEW.setup_id AND organization_id = NEW.organization_id)
             OR (NEW.membership_id IS NOT NULL AND NOT EXISTS (
              SELECT 1 FROM members_membership
               WHERE id = NEW.membership_id AND organization_id = NEW.organization_id))
             OR (NEW.employment_id IS NOT NULL AND NOT EXISTS (
              SELECT 1 FROM access_employment
               WHERE id = NEW.employment_id AND organization_id = NEW.organization_id)) THEN
            RAISE EXCEPTION 'registration scope mismatch' USING ERRCODE = '23514';
          END IF;
          RETURN NEW;
        END $$;
    """)
    schema_editor.execute(f"""CREATE TRIGGER registration_leader_guard BEFORE INSERT OR UPDATE
        ON {TABLE} FOR EACH ROW EXECUTE FUNCTION registration_leader_guard()""")


def no_guard(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    schema_editor.execute(f"DROP TRIGGER IF EXISTS registration_leader_guard ON {TABLE}")
    schema_editor.execute("DROP FUNCTION IF EXISTS registration_leader_guard()")
    schema_editor.execute(disable_rls_sql(TABLE))


class Migration(migrations.Migration):
    dependencies = [
        ("registrations", "0016_leitung_mitarbeitende"),
        ("access", "0022_mitarbeitende"),
    ]

    operations = [migrations.RunPython(guard, no_guard)]
