"""Versiegelte Protokolleinträge: Leeren nur in eine Richtung, Löschen nur mit der Einheit.

Bisher ließ der Auslöser aus audit/0009 an versiegelten Zeilen ``changes``, ``object_repr``
und ``cleared`` beliebig ändern, und gelöscht werden konnten sie ganz ohne Auslöser. Mit den
Rechten der Anwendung ließ sich so jeder Eintrag still leeren oder umbenennen, und Einträge nach
der letzten täglichen Prüfung verschwanden unbemerkt (Sicherheitsprüfung 29.11.2026, H-10).

Neu:

- Leeren nur so, wie es die Löschfristen tun (members/workflows.py, finance/retention.py,
  exchange/importer.py): ``cleared`` wird wahr, ``changes`` leer, die Bezeichnung bleibt oder
  wird „anonymisiert“ (``finance.retention.ANON``). Ein geleerter Eintrag bleibt geleert.
  ``changes`` allein darf sich weiter ändern (neu verschlüsselt beim Schlüsselwechsel); das
  prüft die Kette.
- Löschen einer versiegelten Zeile nur, wenn die ganze Einheit gelöscht wird
  (``finance_gobd_freigeben_einheit`` in derselben Transaktion, finance/0032).

Rückweg: Die Rückwärtsmigration stellt Funktion und Auslöser aus audit/0009 wieder her.
"""

# rueckweg-ok: Die vorige Fassung leert Einträge nur auf die oben genannte Weise und löscht
# versiegelte Einträge nur beim Löschen einer Einheit, das die Freigabe vorher setzt.

from django.db import migrations

ANON = "anonymisiert"

FORWARD = f"""
CREATE OR REPLACE FUNCTION audit_entry_sealed() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    IF OLD.hash = '' THEN
        IF TG_OP = 'DELETE' THEN
            RETURN OLD;
        END IF;
        RETURN NEW;
    END IF;
    IF TG_OP = 'DELETE' THEN
        IF finance_gobd_einheit_frei(OLD.organization_id) THEN
            RETURN OLD;
        END IF;
        RAISE EXCEPTION 'Protokolleintrag % ist versiegelt.', OLD.id
            USING ERRCODE = 'integrity_constraint_violation';
    END IF;
    IF (NEW.id, NEW.organization_id, NEW.user_email, NEW.timestamp, NEW.action,
        NEW.object_type, NEW.object_id, NEW.person_id, NEW.change_set, NEW.via,
        NEW.seq, NEW.prev_hash, NEW.hash, NEW.changes_hash)
       IS DISTINCT FROM
       (OLD.id, OLD.organization_id, OLD.user_email, OLD.timestamp, OLD.action,
        OLD.object_type, OLD.object_id, OLD.person_id, OLD.change_set, OLD.via,
        OLD.seq, OLD.prev_hash, OLD.hash, OLD.changes_hash) THEN
        RAISE EXCEPTION 'Protokolleintrag % ist versiegelt.', OLD.id
            USING ERRCODE = 'integrity_constraint_violation';
    END IF;
    -- Inhalt (changes) darf neu verschlüsselt werden (Schlüsselwechsel, Bestandslauf); ob er
    -- noch stimmt, prüft die Kette über changes_hash. Geleert gilt ein Eintrag aber als
    -- geprüft: Leeren und Umbenennen deshalb nur wie bei den Löschfristen.
    IF (NEW.object_repr, NEW.cleared) IS DISTINCT FROM (OLD.object_repr, OLD.cleared)
       AND NOT (
           NEW.cleared
           AND NEW.changes = '{{}}'::jsonb
           AND (NEW.object_repr = OLD.object_repr OR NEW.object_repr = '{ANON}')
       ) THEN
        RAISE EXCEPTION 'Protokolleintrag % ist versiegelt (nur Leeren erlaubt).', OLD.id
            USING ERRCODE = 'integrity_constraint_violation';
    END IF;
    IF OLD.cleared AND NEW.changes IS DISTINCT FROM '{{}}'::jsonb THEN
        RAISE EXCEPTION 'Protokolleintrag % ist geleert.', OLD.id
            USING ERRCODE = 'integrity_constraint_violation';
    END IF;
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS audit_entry_sealed ON audit_auditentry;
CREATE TRIGGER audit_entry_sealed
    BEFORE UPDATE OR DELETE ON audit_auditentry
    FOR EACH ROW EXECUTE FUNCTION audit_entry_sealed();
"""

BACKWARD = """
DROP TRIGGER IF EXISTS audit_entry_sealed ON audit_auditentry;
CREATE OR REPLACE FUNCTION audit_entry_sealed() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    IF OLD.hash <> '' AND
       (NEW.id, NEW.organization_id, NEW.user_email, NEW.timestamp, NEW.action,
        NEW.object_type, NEW.object_id, NEW.person_id, NEW.change_set, NEW.via,
        NEW.seq, NEW.prev_hash, NEW.hash, NEW.changes_hash)
       IS DISTINCT FROM
       (OLD.id, OLD.organization_id, OLD.user_email, OLD.timestamp, OLD.action,
        OLD.object_type, OLD.object_id, OLD.person_id, OLD.change_set, OLD.via,
        OLD.seq, OLD.prev_hash, OLD.hash, OLD.changes_hash) THEN
        RAISE EXCEPTION 'Protokolleintrag % ist versiegelt.', OLD.id
            USING ERRCODE = 'integrity_constraint_violation';
    END IF;
    RETURN NEW;
END;
$$;
CREATE TRIGGER audit_entry_sealed
    BEFORE UPDATE ON audit_auditentry
    FOR EACH ROW EXECUTE FUNCTION audit_entry_sealed();
"""


def forwards(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(FORWARD, params=None)


def backwards(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(BACKWARD, params=None)


class Migration(migrations.Migration):
    dependencies = [
        ("audit", "0009_versiegelt_vollstaendig"),
        ("finance", "0032_gobd_freigabe"),
    ]

    operations = [migrations.RunPython(forwards, backwards)]
