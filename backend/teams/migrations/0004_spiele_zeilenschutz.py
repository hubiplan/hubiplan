"""Spiele: Zeilenschutz je Verein und Wächter für Spiel, Zusage und Aufstellung.

Spiel, Termin, Mannschaft, Mitgliedschaft und Spielberechtigung gehören zum selben Verein.
Rückweg: Zeilenschutz aus, Wächter wie in 0002; Termine der Spiele werden „nur Vorstand“ und
im Kalender wieder bearbeitbar.
"""

from django.db import migrations

from core.rls import ORG, disable_rls_sql, enable_policy_sql

TABLES = ("teams_match", "teams_matchreply", "teams_matchsquad")

GUARD = """
        CREATE OR REPLACE FUNCTION teams_scope_guard() RETURNS trigger LANGUAGE plpgsql AS $$
        BEGIN
          IF TG_TABLE_NAME = 'teams_team' THEN
            IF (NEW.department_id IS NOT NULL AND NOT EXISTS (
                  SELECT 1 FROM organizations_organization
                   WHERE id = NEW.department_id AND type = 'unit'
                     AND organization_id = NEW.organization_id))
               OR (NEW.previous_id IS NOT NULL AND NOT EXISTS (
                  SELECT 1 FROM teams_team
                   WHERE id = NEW.previous_id AND organization_id = NEW.organization_id)) THEN
              RAISE EXCEPTION 'teams scope mismatch' USING ERRCODE = '23514';
            END IF;
            IF NEW.pass_kind_id IS NOT NULL AND NOT EXISTS (
                  SELECT 1 FROM qualifications_qualificationtype
                   WHERE id = NEW.pass_kind_id AND organization_id = NEW.organization_id) THEN
              RAISE EXCEPTION 'teams scope mismatch' USING ERRCODE = '23514';
            END IF;
          ELSIF TG_TABLE_NAME = 'teams_teammember' THEN
            IF NOT EXISTS (SELECT 1 FROM teams_team
                            WHERE id = NEW.team_id AND organization_id = NEW.organization_id)
               OR NOT EXISTS (SELECT 1 FROM members_membership
                               WHERE id = NEW.membership_id
                                 AND organization_id = NEW.organization_id) THEN
              RAISE EXCEPTION 'teams scope mismatch' USING ERRCODE = '23514';
            END IF;
          ELSIF TG_TABLE_NAME = 'teams_teamtraining' THEN
            IF NOT EXISTS (SELECT 1 FROM teams_team
                            WHERE id = NEW.team_id AND organization_id = NEW.organization_id)
               OR NOT EXISTS (SELECT 1 FROM training_traininggroup
                               WHERE id = NEW.group_id
                                 AND organization_id = NEW.organization_id) THEN
              RAISE EXCEPTION 'teams scope mismatch' USING ERRCODE = '23514';
            END IF;
          ELSIF TG_TABLE_NAME = 'teams_match' THEN
            IF NOT EXISTS (SELECT 1 FROM teams_team
                            WHERE id = NEW.team_id AND organization_id = NEW.organization_id)
               OR NOT EXISTS (SELECT 1 FROM events_event
                               WHERE id = NEW.event_id
                                 AND organization_id = NEW.organization_id) THEN
              RAISE EXCEPTION 'teams scope mismatch' USING ERRCODE = '23514';
            END IF;
          ELSIF TG_TABLE_NAME IN ('teams_matchreply', 'teams_matchsquad') THEN
            IF NOT EXISTS (SELECT 1 FROM teams_match
                            WHERE id = NEW.match_id AND organization_id = NEW.organization_id)
               OR NOT EXISTS (SELECT 1 FROM members_membership
                               WHERE id = NEW.membership_id
                                 AND organization_id = NEW.organization_id) THEN
              RAISE EXCEPTION 'teams scope mismatch' USING ERRCODE = '23514';
            END IF;
          END IF;
          RETURN NEW;
        END $$;
"""

GUARD_BEFORE = """
        CREATE OR REPLACE FUNCTION teams_scope_guard() RETURNS trigger LANGUAGE plpgsql AS $$
        BEGIN
          IF TG_TABLE_NAME = 'teams_team' THEN
            IF (NEW.department_id IS NOT NULL AND NOT EXISTS (
                  SELECT 1 FROM organizations_organization
                   WHERE id = NEW.department_id AND type = 'unit'
                     AND organization_id = NEW.organization_id))
               OR (NEW.previous_id IS NOT NULL AND NOT EXISTS (
                  SELECT 1 FROM teams_team
                   WHERE id = NEW.previous_id AND organization_id = NEW.organization_id)) THEN
              RAISE EXCEPTION 'teams scope mismatch' USING ERRCODE = '23514';
            END IF;
          ELSIF TG_TABLE_NAME = 'teams_teammember' THEN
            IF NOT EXISTS (SELECT 1 FROM teams_team
                            WHERE id = NEW.team_id AND organization_id = NEW.organization_id)
               OR NOT EXISTS (SELECT 1 FROM members_membership
                               WHERE id = NEW.membership_id
                                 AND organization_id = NEW.organization_id) THEN
              RAISE EXCEPTION 'teams scope mismatch' USING ERRCODE = '23514';
            END IF;
          ELSIF TG_TABLE_NAME = 'teams_teamtraining' THEN
            IF NOT EXISTS (SELECT 1 FROM teams_team
                            WHERE id = NEW.team_id AND organization_id = NEW.organization_id)
               OR NOT EXISTS (SELECT 1 FROM training_traininggroup
                               WHERE id = NEW.group_id
                                 AND organization_id = NEW.organization_id) THEN
              RAISE EXCEPTION 'teams scope mismatch' USING ERRCODE = '23514';
            END IF;
          END IF;
          RETURN NEW;
        END $$;
"""


def rls(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    for table in TABLES:
        schema_editor.execute(enable_policy_sql(table, f"organization_id = {ORG}"))
    schema_editor.execute(GUARD)
    for table in TABLES:
        schema_editor.execute(f"""CREATE TRIGGER teams_scope_guard BEFORE INSERT OR UPDATE
            ON {table} FOR EACH ROW EXECUTE FUNCTION teams_scope_guard()""")


def no_rls(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    schema_editor.execute("SELECT set_config('app.bypass_rls', 'on', true)")
    schema_editor.execute(
        "UPDATE events_event SET visibility = 'board', managed_by = '' "
        "WHERE managed_by = 'teams'"
    )
    for table in TABLES:
        schema_editor.execute(f"DROP TRIGGER IF EXISTS teams_scope_guard ON {table}")
        schema_editor.execute(disable_rls_sql(table))
    schema_editor.execute(GUARD_BEFORE)


class Migration(migrations.Migration):
    dependencies = [("teams", "0003_spiele")]

    operations = [migrations.RunPython(rls, no_rls)]
