"""Fahrgemeinschaften: Zeilenschutz je Verein und Prüfung, dass Fahrer, Mitfahrende und
Gesuche zum selben Verein gehören wie die Fahrt und der Termin.
Rückweg: Prüfung und Zeilenschutz entfallen."""

from django.db import migrations

from core.rls import ORG, disable_rls_sql, enable_policy_sql

TABLES = ("events_ride", "events_ridepassenger", "events_riderequest")


def rls(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    for table in TABLES:
        schema_editor.execute(enable_policy_sql(table, f"organization_id = {ORG}"))
    schema_editor.execute("""
        CREATE FUNCTION events_ride_guard() RETURNS trigger LANGUAGE plpgsql AS $$
        BEGIN
          IF TG_TABLE_NAME = 'events_ride' THEN
            IF NOT EXISTS (SELECT 1 FROM members_membership
                            WHERE id = NEW.driver_id AND organization_id = NEW.organization_id)
               OR NOT EXISTS (SELECT 1 FROM events_event
                            WHERE id = NEW.event_id AND organization_id = NEW.organization_id) THEN
              RAISE EXCEPTION 'ride scope mismatch' USING ERRCODE = '23514';
            END IF;
            RETURN NEW;
          END IF;
          -- Felder von NEW nur in der Verzweigung der eigenen Tabelle ansprechen:
          -- PL/pgSQL wertet AND nicht verlässlich verkürzt aus
          IF NOT EXISTS (SELECT 1 FROM members_membership
                          WHERE id = NEW.membership_id AND organization_id = NEW.organization_id) THEN
            RAISE EXCEPTION 'ride scope mismatch' USING ERRCODE = '23514';
          END IF;
          IF TG_TABLE_NAME = 'events_ridepassenger' THEN
            IF NOT EXISTS (SELECT 1 FROM events_ride
                            WHERE id = NEW.ride_id AND organization_id = NEW.organization_id) THEN
              RAISE EXCEPTION 'ride scope mismatch' USING ERRCODE = '23514';
            END IF;
          ELSIF NOT EXISTS (SELECT 1 FROM events_event
                             WHERE id = NEW.event_id AND organization_id = NEW.organization_id) THEN
            RAISE EXCEPTION 'ride scope mismatch' USING ERRCODE = '23514';
          END IF;
          RETURN NEW;
        END $$;
    """)
    for table in TABLES:
        schema_editor.execute(f"""CREATE TRIGGER events_ride_guard BEFORE INSERT OR UPDATE
            ON {table} FOR EACH ROW EXECUTE FUNCTION events_ride_guard()""")


def no_rls(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    for table in TABLES:
        schema_editor.execute(f"DROP TRIGGER IF EXISTS events_ride_guard ON {table}")
        schema_editor.execute(disable_rls_sql(table))
    schema_editor.execute("DROP FUNCTION IF EXISTS events_ride_guard()")


class Migration(migrations.Migration):
    dependencies = [("events", "0022_fahrgemeinschaften")]

    operations = [migrations.RunPython(rls, no_rls)]
