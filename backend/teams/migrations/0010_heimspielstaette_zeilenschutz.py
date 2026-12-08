"""Heimspielstätte: Wächter prüft, dass die Anlage zum selben Verein gehört.

Rückweg: Wächter wie in 0008.
"""

import importlib

from django.db import migrations

BEFORE = importlib.import_module("teams.migrations.0008_ergebnisse_zeilenschutz").GUARD

PASS_KIND = "            IF NEW.pass_kind_id IS NOT NULL AND NOT EXISTS ("

VENUE = """            IF NEW.home_venue_id IS NOT NULL AND NOT EXISTS (
                  SELECT 1 FROM materials_materialitem
                   WHERE id = NEW.home_venue_id AND organization_id = NEW.organization_id) THEN
              RAISE EXCEPTION 'teams scope mismatch' USING ERRCODE = '23514';
            END IF;
"""

GUARD = BEFORE.replace(PASS_KIND, VENUE + PASS_KIND, 1)
assert GUARD != BEFORE


def guard(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(GUARD)


def guard_before(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(BEFORE)


class Migration(migrations.Migration):
    dependencies = [("teams", "0009_heimspielstaette")]

    operations = [migrations.RunPython(guard, guard_before)]
