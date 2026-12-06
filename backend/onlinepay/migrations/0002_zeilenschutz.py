"""Online-Bezahlung: Zeilenschutz je Einheit.

Ein Bezahlvorgang gehört zur Einheit seiner Rechnung. Rückweg: Zeilenschutz aus.
"""

from django.db import migrations

from core.rls import ORG, disable_rls_sql, enable_policy_sql

TABLES = ("onlinepay_providerconfig", "onlinepay_onlinepayment")


def rls(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    for table in TABLES:
        schema_editor.execute(enable_policy_sql(table, f"organization_id = {ORG}"))
    schema_editor.execute("""
        CREATE FUNCTION onlinepay_scope_guard() RETURNS trigger LANGUAGE plpgsql AS $$
        BEGIN
          IF NOT EXISTS (SELECT 1 FROM billing_invoice
                          WHERE id = NEW.invoice_id
                            AND organization_id = NEW.organization_id) THEN
            RAISE EXCEPTION 'onlinepay scope mismatch' USING ERRCODE = '23514';
          END IF;
          RETURN NEW;
        END $$;
    """)
    schema_editor.execute("""CREATE TRIGGER onlinepay_scope_guard BEFORE INSERT OR UPDATE
        ON onlinepay_onlinepayment FOR EACH ROW EXECUTE FUNCTION onlinepay_scope_guard()""")


def no_rls(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    schema_editor.execute("DROP TRIGGER IF EXISTS onlinepay_scope_guard ON onlinepay_onlinepayment")
    schema_editor.execute("DROP FUNCTION IF EXISTS onlinepay_scope_guard()")
    for table in TABLES:
        schema_editor.execute(disable_rls_sql(table))


class Migration(migrations.Migration):
    dependencies = [("onlinepay", "0001_online_bezahlung")]

    operations = [migrations.RunPython(rls, no_rls)]
