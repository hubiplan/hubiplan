"""Trainingsgruppen: Zeilenschutz je Verein und Prüfung, dass Gruppe, Mitglieder und Leitung zum
Verein gehören. Rückweg: Prüfung und Zeilenschutz der neuen Tabellen entfallen.
"""

from django.db import migrations

from core.rls import ORG, disable_rls_sql, enable_policy_sql

TABLES = ("training_traininggroup", "training_groupmember", "training_sessionleader")


def rls(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    for table in TABLES:
        schema_editor.execute(enable_policy_sql(table, f"organization_id = {ORG}"))
    schema_editor.execute("""
        CREATE FUNCTION training_group_guard() RETURNS trigger LANGUAGE plpgsql AS $$
        DECLARE parent_org bigint;
        BEGIN
          IF TG_TABLE_NAME = 'training_traininggroup' THEN
            IF NEW.department_id IS NOT NULL AND NOT EXISTS (
                SELECT 1 FROM organizations_organization
                 WHERE id = NEW.department_id AND type = 'unit'
                   AND organization_id = NEW.organization_id) THEN
              RAISE EXCEPTION 'training scope mismatch' USING ERRCODE = '23514';
            END IF;
            RETURN NEW;
          END IF;
          IF TG_TABLE_NAME = 'training_trainingsession' THEN
            IF NEW.group_id IS NOT NULL THEN
              SELECT organization_id INTO parent_org
                FROM training_traininggroup WHERE id = NEW.group_id;
              IF parent_org IS DISTINCT FROM NEW.organization_id THEN
                RAISE EXCEPTION 'training scope mismatch' USING ERRCODE = '23514';
              END IF;
            END IF;
            RETURN NEW;
          END IF;
          SELECT organization_id INTO parent_org
            FROM members_membership WHERE id = NEW.membership_id;
          IF parent_org IS DISTINCT FROM NEW.organization_id THEN
            RAISE EXCEPTION 'training scope mismatch' USING ERRCODE = '23514';
          END IF;
          IF TG_TABLE_NAME = 'training_groupmember' THEN
            SELECT organization_id INTO parent_org
              FROM training_traininggroup WHERE id = NEW.group_id;
          ELSE
            SELECT organization_id INTO parent_org
              FROM training_trainingsession WHERE id = NEW.session_id;
          END IF;
          IF parent_org IS DISTINCT FROM NEW.organization_id THEN
            RAISE EXCEPTION 'training scope mismatch' USING ERRCODE = '23514';
          END IF;
          RETURN NEW;
        END $$;
    """)
    for table in (*TABLES, "training_trainingsession"):
        schema_editor.execute(f"""CREATE TRIGGER training_group_guard BEFORE INSERT OR UPDATE
            ON {table} FOR EACH ROW EXECUTE FUNCTION training_group_guard()""")


def no_rls(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    for table in (*TABLES, "training_trainingsession"):
        schema_editor.execute(f"DROP TRIGGER IF EXISTS training_group_guard ON {table}")
    for table in TABLES:
        schema_editor.execute(disable_rls_sql(table))
    schema_editor.execute("DROP FUNCTION IF EXISTS training_group_guard()")


class Migration(migrations.Migration):
    dependencies = [("training", "0003_trainingsgruppen")]

    operations = [migrations.RunPython(rls, no_rls)]
