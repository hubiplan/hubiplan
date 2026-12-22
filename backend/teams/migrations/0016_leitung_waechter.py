"""Trainer, Co-Trainer und Betreuer dürfen Mitarbeitende sein (docs/mitarbeitende.md): Der
Wächter prüft im Kader Mitgliedschaft oder Beschäftigung.

Rückweg: vorher Mitarbeitende aus den Mannschaften austragen, sonst scheitert in 0015 das
Pflichtfeld Mitgliedschaft.
"""

import importlib

from django.db import migrations

BEFORE = importlib.import_module("teams.migrations.0014_spieler_des_spiels_zeilenschutz").GUARD

MEMBER = """OR NOT EXISTS (SELECT 1 FROM members_membership
                               WHERE id = NEW.membership_id
                                 AND organization_id = NEW.organization_id) THEN"""

HOLDER = """OR (NEW.membership_id IS NOT NULL AND NOT EXISTS (
                  SELECT 1 FROM members_membership
                   WHERE id = NEW.membership_id AND organization_id = NEW.organization_id))
               OR (NEW.employment_id IS NOT NULL AND NOT EXISTS (
                  SELECT 1 FROM access_employment
                   WHERE id = NEW.employment_id AND organization_id = NEW.organization_id)) THEN"""

# Nur der Zweig des Kaders; die übrigen Tabellen kennen keine Mitarbeitenden
START = BEFORE.index("'teams_teammember'")
END = BEFORE.index("ELSIF", START)
GUARD = BEFORE[:START] + BEFORE[START:END].replace(MEMBER, HOLDER, 1) + BEFORE[END:]
assert GUARD != BEFORE


def guard(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(GUARD)


def no_guard(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(BEFORE)


class Migration(migrations.Migration):
    dependencies = [
        ("teams", "0015_leitung_mitarbeitende"),
        ("access", "0022_mitarbeitende"),
    ]

    operations = [migrations.RunPython(guard, no_guard)]
