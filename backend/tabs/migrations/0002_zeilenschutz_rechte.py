"""Verzehrkonto: Zeilenschutz je Verein und Rechte für bestehende Rollen.

Rollen des Vereins, die Rechnungen bearbeiten, dürfen das Verzehrkonto führen; wer Rechnungen
sehen darf, sieht es auch. Das Modul ist anfangs aus.
Rückweg: Codes entfernen, Zeilenschutz aus.
"""

from django.db import migrations

from core.rls import ORG, disable_rls_sql, enable_policy_sql

TABLES = ("tabs_tabsettings", "tabs_tabitem", "tabs_tabentry")
VIEW = "tabs.view"
EDIT = "tabs.edit"


def _bypass(schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute("SELECT set_config('app.bypass_rls', 'on', true)")


def rls(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    for table in TABLES:
        schema_editor.execute(enable_policy_sql(table, f"organization_id = {ORG}"))
    # Ein Strich gehört zur Organisation seines Artikels, seiner Mitgliedschaft, seines Termins
    # und seiner Rechnung; die Kategorie der Einstellungen zur selben Organisation
    schema_editor.execute("""
        CREATE FUNCTION tabs_scope_guard() RETURNS trigger LANGUAGE plpgsql AS $$
        BEGIN
          IF TG_TABLE_NAME = 'tabs_tabsettings' THEN
            IF NEW.category_id IS NOT NULL AND NOT EXISTS (
                SELECT 1 FROM finance_category
                 WHERE id = NEW.category_id AND organization_id = NEW.organization_id) THEN
              RAISE EXCEPTION 'tabs scope mismatch' USING ERRCODE = '23514';
            END IF;
          ELSIF TG_TABLE_NAME = 'tabs_tabentry' THEN
            IF NOT EXISTS (SELECT 1 FROM members_membership
                            WHERE id = NEW.membership_id
                              AND organization_id = NEW.organization_id)
               OR (NEW.item_id IS NOT NULL AND NOT EXISTS (
                    SELECT 1 FROM tabs_tabitem
                     WHERE id = NEW.item_id AND organization_id = NEW.organization_id))
               OR (NEW.event_id IS NOT NULL AND NOT EXISTS (
                    SELECT 1 FROM events_event
                     WHERE id = NEW.event_id AND organization_id = NEW.organization_id))
               OR (NEW.invoice_id IS NOT NULL AND NOT EXISTS (
                    SELECT 1 FROM billing_invoice
                     WHERE id = NEW.invoice_id AND organization_id = NEW.organization_id)) THEN
              RAISE EXCEPTION 'tabs scope mismatch' USING ERRCODE = '23514';
            END IF;
          END IF;
          RETURN NEW;
        END $$;
    """)
    for table in ("tabs_tabsettings", "tabs_tabentry"):
        schema_editor.execute(f"""CREATE TRIGGER tabs_scope_guard BEFORE INSERT OR UPDATE
            ON {table} FOR EACH ROW EXECUTE FUNCTION tabs_scope_guard()""")


def no_rls(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    for table in ("tabs_tabsettings", "tabs_tabentry"):
        schema_editor.execute(f"DROP TRIGGER IF EXISTS tabs_scope_guard ON {table}")
    for table in TABLES:
        schema_editor.execute(disable_rls_sql(table))
    schema_editor.execute("DROP FUNCTION IF EXISTS tabs_scope_guard()")


def grant(apps, schema_editor):
    _bypass(schema_editor)
    Role = apps.get_model("access", "Role")
    for role in Role._base_manager.filter(organization__type="club").iterator():
        perms = set(role.permissions or [])
        if "billing.edit" in perms:
            add = {VIEW, EDIT}
        elif "billing.view" in perms:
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
        ("tabs", "0001_verzehrkonto"),
        ("access", "0021_fruehere_codes_nachziehen"),
    ]

    operations = [
        migrations.RunPython(rls, no_rls),
        migrations.RunPython(grant, revoke),
    ]
