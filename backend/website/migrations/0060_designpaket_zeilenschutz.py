"""Zeilenschutz der Designpakete beim Schreiben (Sicherheitsprüfung 29.11.2026, M-10).

Bisher galt die Leseregel aus website/0049 auch beim Schreiben: Jede Einheit hätte in der
Datenbank Pakete der Installation (ohne Einheit) ändern oder löschen können. Die Anwendung
verhindert das, die Datenbank jetzt auch. Pakete der Installation schreibt nur noch, wer am
Zeilenschutz vorbei arbeitet (Plattformverwalter, ``rls_bypass``).

Die Freigaben (``website_designpackage_websites``) hatten gar keinen Zeilenschutz. Eine Einheit
sieht und ändert jetzt nur die Freigaben ihrer eigenen Webseiten.

Rückweg: Die Rückwärtsmigration stellt die Regel aus website/0049 wieder her und schaltet den
Zeilenschutz der Freigaben ab.
"""

# rueckweg-ok: Die vorige Fassung arbeitet mit der strengeren Regel weiter. Nur Pakete der
# Installation kann sie nicht mehr einspielen oder löschen (Plattformverwalter, selten).

from django.db import migrations

from core.rls import ORG, disable_rls_sql, enable_policy_sql

TABLE = "website_designpackage"
VISIBLE = f"organization_id IS NULL OR organization_id = {ORG}"
OWN = f"organization_id = {ORG}"

RELEASES = "website_designpackage_websites"
OWN_WEBSITE = "EXISTS (SELECT 1 FROM website_website w WHERE w.id = website_id)"


def forwards(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(enable_policy_sql(TABLE, VISIBLE, OWN))
        schema_editor.execute(enable_policy_sql(RELEASES, OWN_WEBSITE))


def backwards(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(enable_policy_sql(TABLE, VISIBLE))
        schema_editor.execute(disable_rls_sql(RELEASES))


class Migration(migrations.Migration):
    dependencies = [("website", "0059_fassung")]

    operations = [migrations.RunPython(forwards, backwards)]
