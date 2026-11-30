"""„Kasse festgeschrieben bis“ lässt sich in der Datenbank nur noch vorwärts schieben.

Bisher prüfte nur die Anwendung (``finance.services.fix_until``), dass die Festschreibung
nicht zurückgenommen wird. Mit den Rechten der Anwendung ließ sich das Datum aber direkt
verkleinern oder löschen; danach galten festgeschriebene Buchungen wieder als änderbar
(Sicherheitsprüfung 29.11.2026, H-11). Ausnahme bleibt das Löschen einer ganzen Einheit mit
Freigabe aus finance/0032.

Rückweg: Die Rückwärtsmigration entfernt Auslöser und Funktion.
"""

# rueckweg-ok: Die vorige Fassung schiebt das Datum ebenfalls nur vorwärts (fix_until).

from django.db import migrations

FORWARD = """
CREATE OR REPLACE FUNCTION organizations_lock_forward() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    IF OLD.finance_locked_until IS NOT NULL
       AND (NEW.finance_locked_until IS NULL
            OR NEW.finance_locked_until < OLD.finance_locked_until)
       AND NOT finance_gobd_einheit_frei(OLD.id) THEN
        RAISE EXCEPTION 'Kasse von % ist bis % festgeschrieben.', OLD.id, OLD.finance_locked_until
            USING ERRCODE = 'integrity_constraint_violation';
    END IF;
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS organizations_lock_forward ON organizations_organization;
CREATE TRIGGER organizations_lock_forward
    BEFORE UPDATE OF finance_locked_until ON organizations_organization
    FOR EACH ROW EXECUTE FUNCTION organizations_lock_forward();
"""

BACKWARD = """
DROP TRIGGER IF EXISTS organizations_lock_forward ON organizations_organization;
DROP FUNCTION IF EXISTS organizations_lock_forward();
"""


def forwards(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(FORWARD, params=None)


def backwards(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(BACKWARD, params=None)


class Migration(migrations.Migration):
    dependencies = [("finance", "0043_fassung_quittungen")]

    operations = [migrations.RunPython(forwards, backwards)]
