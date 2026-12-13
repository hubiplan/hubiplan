"""Verfügbarkeitsabfragen: Zeilenschutz je Verein und Wächter.

Abfrage, Mannschaft, Spiel, Möglichkeit, Antwort und Mitgliedschaft gehören zum selben Verein.
Rückweg: Zeilenschutz aus, Wächter wie in 0010.
"""

import importlib

from django.db import migrations

from core.rls import ORG, disable_rls_sql, enable_policy_sql

TABLES = ("teams_availabilitypoll", "teams_availabilityoption", "teams_availabilityanswer")

BEFORE = importlib.import_module("teams.migrations.0010_heimspielstaette_zeilenschutz").GUARD

BRANCH = """          ELSIF TG_TABLE_NAME = 'teams_availabilitypoll' THEN
            IF NOT EXISTS (SELECT 1 FROM teams_team
                            WHERE id = NEW.team_id AND organization_id = NEW.organization_id)
               OR (NEW.match_id IS NOT NULL AND NOT EXISTS (
                  SELECT 1 FROM teams_match
                   WHERE id = NEW.match_id AND organization_id = NEW.organization_id)) THEN
              RAISE EXCEPTION 'teams scope mismatch' USING ERRCODE = '23514';
            END IF;
          ELSIF TG_TABLE_NAME = 'teams_availabilityoption' THEN
            IF NOT EXISTS (SELECT 1 FROM teams_availabilitypoll
                            WHERE id = NEW.poll_id AND organization_id = NEW.organization_id) THEN
              RAISE EXCEPTION 'teams scope mismatch' USING ERRCODE = '23514';
            END IF;
          ELSIF TG_TABLE_NAME = 'teams_availabilityanswer' THEN
            IF NOT EXISTS (SELECT 1 FROM teams_availabilityoption
                            WHERE id = NEW.option_id AND organization_id = NEW.organization_id)
               OR NOT EXISTS (SELECT 1 FROM members_membership
                               WHERE id = NEW.membership_id
                                 AND organization_id = NEW.organization_id) THEN
              RAISE EXCEPTION 'teams scope mismatch' USING ERRCODE = '23514';
            END IF;
          END IF;
          RETURN NEW;"""

GUARD = BEFORE.replace("          END IF;\n          RETURN NEW;", BRANCH, 1)
assert GUARD != BEFORE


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
    for table in TABLES:
        schema_editor.execute(f"DROP TRIGGER IF EXISTS teams_scope_guard ON {table}")
        schema_editor.execute(disable_rls_sql(table))
    schema_editor.execute(BEFORE)


class Migration(migrations.Migration):
    dependencies = [("teams", "0011_verfuegbarkeit")]

    operations = [migrations.RunPython(rls, no_rls)]
