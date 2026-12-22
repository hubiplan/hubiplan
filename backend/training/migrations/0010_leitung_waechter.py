"""Übungsleiter und Leitung eines Trainings dürfen Mitarbeitende sein (docs/mitarbeitende.md):
Der Wächter prüft die Beschäftigung, sonst wie bisher die Mitgliedschaft.

Rückweg: vorher Einträge von Mitarbeitenden austragen, sonst scheitert in 0009 das Pflichtfeld.
"""

from django.db import migrations

GUARD = """
        CREATE OR REPLACE FUNCTION training_group_guard() RETURNS trigger LANGUAGE plpgsql AS $$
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
          --HOLDER--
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
"""

MEMBER = """SELECT organization_id INTO parent_org
            FROM members_membership WHERE id = NEW.membership_id;"""

HOLDER = f"""IF NEW.employment_id IS NOT NULL THEN
            SELECT organization_id INTO parent_org
              FROM access_employment WHERE id = NEW.employment_id;
          ELSE
            {MEMBER}
          END IF;"""


def guard(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(GUARD.replace("--HOLDER--", HOLDER))


def no_guard(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(GUARD.replace("--HOLDER--", MEMBER))


class Migration(migrations.Migration):
    dependencies = [
        ("training", "0009_leitung_mitarbeitende"),
        ("access", "0022_mitarbeitende"),
    ]

    operations = [migrations.RunPython(guard, no_guard)]
