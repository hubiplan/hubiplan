"""Zuschnitt der Module (Modulverzeichnis, Fassung 7).

Nichts verschwindet:
- Wo Ausschreibungen an sind, wird „Ausschreibungen und Meldungen“ (``entries``) eingeschaltet.
  ``calls`` bleibt in der Liste stehen, damit die vorige Fassung beim Rückweg weiter
  Ausschreibungen zeigt; die neue Fassung kennt die Kennung nicht mehr und überliest sie.
- Wo es Regeln für Arbeitsstunden gibt, wird das neue Modul „Arbeitsstunden“ eingeschaltet.
Freigaben der Plattform (``released_modules``, leer = alles) wachsen genauso mit.
Rückweg: Die beiden Kennungen werden nur dort entfernt, wo sie hinzukamen, ist nicht
feststellbar; sie bleiben stehen und schaden der vorigen Fassung nicht (unbekannte Kennungen).
"""

from django.db import migrations


def _bypass(schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute("SELECT set_config('app.bypass_rls', 'on', true)")


def _add(ids, extra):
    return sorted(set(ids or []) | extra)


def forward(apps, schema_editor):
    _bypass(schema_editor)
    Organization = apps.get_model("organizations", "Organization")
    WorkHourRule = apps.get_model("billing", "WorkHourRule")
    with_rules = set(WorkHourRule.objects.values_list("organization_id", flat=True))
    for org in Organization.objects.filter(type__in=("federation", "club")):
        enabled = set(org.enabled_modules or [])
        released = set(org.released_modules or [])
        add_enabled, add_released = set(), set()
        if "calls" in enabled and "entries" not in enabled:
            add_enabled.add("entries")
        if "calls" in released and "entries" not in released:
            add_released.add("entries")
        if org.pk in with_rules and "members" in enabled:
            add_enabled.add("workhours")
            if released:
                add_released.add("workhours")
        fields = []
        if add_enabled:
            org.enabled_modules = _add(enabled, add_enabled)
            fields.append("enabled_modules")
        if add_released and released:
            org.released_modules = _add(released, add_released)
            fields.append("released_modules")
        if fields:
            org.save(update_fields=fields)


class Migration(migrations.Migration):
    dependencies = [
        ("organizations", "0082_bestandsmeldung"),
        ("billing", "0046_zahlungsweg_online"),
    ]

    operations = [migrations.RunPython(forward, migrations.RunPython.noop)]
