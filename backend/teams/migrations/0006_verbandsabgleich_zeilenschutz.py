"""Verbandsabgleich: Zeilenschutz je Verein und Wächter für den Verlauf am Spiel.

Rückweg: Zeilenschutz aus, Wächter wie in 0004.
"""

import importlib

from django.db import migrations

from core.rls import ORG, disable_rls_sql, enable_policy_sql

TABLE = "teams_matchchange"

BEFORE = importlib.import_module("teams.migrations.0004_spiele_zeilenschutz").GUARD

BRANCH = """          ELSIF TG_TABLE_NAME = 'teams_matchchange' THEN
            IF NOT EXISTS (SELECT 1 FROM teams_match
                            WHERE id = NEW.match_id AND organization_id = NEW.organization_id) THEN
              RAISE EXCEPTION 'teams scope mismatch' USING ERRCODE = '23514';
            END IF;
          END IF;
          RETURN NEW;"""

GUARD = BEFORE.replace("          END IF;\n          RETURN NEW;", BRANCH, 1)
assert GUARD != BEFORE


def rls(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    schema_editor.execute(enable_policy_sql(TABLE, f"organization_id = {ORG}"))
    schema_editor.execute(GUARD)
    schema_editor.execute(f"""CREATE TRIGGER teams_scope_guard BEFORE INSERT OR UPDATE
        ON {TABLE} FOR EACH ROW EXECUTE FUNCTION teams_scope_guard()""")


def no_rls(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    schema_editor.execute(f"DROP TRIGGER IF EXISTS teams_scope_guard ON {TABLE}")
    schema_editor.execute(disable_rls_sql(TABLE))
    schema_editor.execute(BEFORE)


class Migration(migrations.Migration):
    dependencies = [("teams", "0005_verbandsabgleich")]

    operations = [migrations.RunPython(rls, no_rls)]
