"""Punktekarten: Zeilenschutz je Verein und Prüfung, dass Kartenart, Gruppe, Mitglied, Karte,
Termin und Anwesenheit zum selben Verein gehören. Rückweg: Prüfung und Zeilenschutz entfallen.
"""

from django.db import migrations

from core.rls import ORG, disable_rls_sql, enable_policy_sql

TABLES = ("training_cardtype", "training_punchcard", "training_stamp")


def rls(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    for table in TABLES:
        schema_editor.execute(enable_policy_sql(table, f"organization_id = {ORG}"))
    schema_editor.execute("""
        CREATE FUNCTION training_card_guard() RETURNS trigger LANGUAGE plpgsql AS $$
        BEGIN
          IF TG_TABLE_NAME = 'training_cardtype' THEN
            IF NEW.group_id IS NOT NULL AND NOT EXISTS (
                SELECT 1 FROM training_traininggroup
                 WHERE id = NEW.group_id AND organization_id = NEW.organization_id) THEN
              RAISE EXCEPTION 'punch card scope mismatch' USING ERRCODE = '23514';
            END IF;
            RETURN NEW;
          END IF;
          IF TG_TABLE_NAME = 'training_punchcard' THEN
            IF NOT EXISTS (SELECT 1 FROM training_cardtype
                            WHERE id = NEW.card_type_id AND organization_id = NEW.organization_id)
               OR NOT EXISTS (SELECT 1 FROM members_membership
                            WHERE id = NEW.membership_id AND organization_id = NEW.organization_id)
               OR (NEW.invoice_id IS NOT NULL AND NOT EXISTS (
                     SELECT 1 FROM billing_invoice
                      WHERE id = NEW.invoice_id AND organization_id = NEW.organization_id)) THEN
              RAISE EXCEPTION 'punch card scope mismatch' USING ERRCODE = '23514';
            END IF;
            RETURN NEW;
          END IF;
          IF NOT EXISTS (SELECT 1 FROM training_punchcard
                          WHERE id = NEW.card_id AND organization_id = NEW.organization_id)
             OR (NEW.session_id IS NOT NULL AND NOT EXISTS (
                   SELECT 1 FROM training_trainingsession
                    WHERE id = NEW.session_id AND organization_id = NEW.organization_id))
             OR (NEW.attendance_id IS NOT NULL AND NOT EXISTS (
                   SELECT 1 FROM training_attendance
                    WHERE id = NEW.attendance_id AND organization_id = NEW.organization_id)) THEN
            RAISE EXCEPTION 'punch card scope mismatch' USING ERRCODE = '23514';
          END IF;
          RETURN NEW;
        END $$;
    """)
    for table in TABLES:
        schema_editor.execute(f"""CREATE TRIGGER training_card_guard BEFORE INSERT OR UPDATE
            ON {table} FOR EACH ROW EXECUTE FUNCTION training_card_guard()""")


def no_rls(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    for table in TABLES:
        schema_editor.execute(f"DROP TRIGGER IF EXISTS training_card_guard ON {table}")
        schema_editor.execute(disable_rls_sql(table))
    schema_editor.execute("DROP FUNCTION IF EXISTS training_card_guard()")


class Migration(migrations.Migration):
    dependencies = [("training", "0005_punktekarten")]

    operations = [migrations.RunPython(rls, no_rls)]
