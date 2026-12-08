"""Mannschaften: Zeilenschutz je Verein und Rechte für bestehende Rollen.

Rollen des Vereins, die Trainings erfassen, dürfen Mannschaften führen; wer Trainings sehen
darf, sieht auch die Mannschaften. Das Modul ist anfangs aus.
Rückweg: Codes entfernen, Zeilenschutz aus.
"""

from django.db import migrations

from core.rls import ORG, disable_rls_sql, enable_policy_sql

TABLES = ("teams_team", "teams_teammember", "teams_teamtraining")
VIEW = "teams.view"
EDIT = "teams.edit"


def _bypass(schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute("SELECT set_config('app.bypass_rls', 'on', true)")


def rls(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    for table in TABLES:
        schema_editor.execute(enable_policy_sql(table, f"organization_id = {ORG}"))
    # Abteilung, Vorsaison, Mannschaft, Mitgliedschaft und Trainingsgruppe gehören zum selben
    # Verein wie die Zeile (PL/pgSQL wertet AND nicht verkürzt aus: je Tabelle ein Zweig)
    schema_editor.execute("""
        CREATE FUNCTION teams_scope_guard() RETURNS trigger LANGUAGE plpgsql AS $$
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
    """)
    for table in TABLES:
        schema_editor.execute(f"""CREATE TRIGGER teams_scope_guard BEFORE INSERT OR UPDATE
            ON {table} FOR EACH ROW EXECUTE FUNCTION teams_scope_guard()""")


def no_rls(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    for table in TABLES:
        schema_editor.execute(f"DROP TRIGGER IF EXISTS teams_scope_guard ON {table}")
        schema_editor.execute(disable_rls_sql(table))
    schema_editor.execute("DROP FUNCTION IF EXISTS teams_scope_guard()")


def grant(apps, schema_editor):
    _bypass(schema_editor)
    Role = apps.get_model("access", "Role")
    for role in Role._base_manager.filter(organization__type="club").iterator():
        perms = set(role.permissions or [])
        if "training.edit" in perms:
            add = {VIEW, EDIT}
        elif "training.view" in perms:
            add = {VIEW}
        else:
            continue
        if add - perms:
            Role._base_manager.filter(pk=role.pk).update(permissions=sorted(perms | add))


def revoke(apps, schema_editor):
    _bypass(schema_editor)
    Role = apps.get_model("access", "Role")
    for role in Role._base_manager.iterator():
        perms = [p for p in role.permissions or [] if p not in (VIEW, EDIT)]
        if perms != list(role.permissions or []):
            Role._base_manager.filter(pk=role.pk).update(permissions=perms)


class Migration(migrations.Migration):
    dependencies = [
        ("teams", "0001_mannschaften"),
        ("access", "0021_fruehere_codes_nachziehen"),
    ]

    operations = [
        migrations.RunPython(rls, no_rls),
        migrations.RunPython(grant, revoke),
    ]
