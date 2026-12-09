"""Auftritte als eigenes Modul (Modulverzeichnis, Fassung 8).

Auftritte mit Anfrage, Vertrag, Gage, Abrechnung und Auszahlung waren ein Teil von Musik. Wo
Musik an ist, wird das neue Modul „Auftritte“ (``performances``) eingeschaltet, damit nichts
verschwindet. Freigaben der Plattform (``released_modules``, leer = alles) wachsen genauso mit;
ausgeblendete Module der Untereinheiten ebenso, damit eine Untereinheit ohne Musik auch keine
Auftritte bekommt.
Rückweg: Die Kennung bleibt stehen und schadet der vorigen Fassung nicht (unbekannte Kennung).
"""

from django.db import migrations


def _bypass(schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute("SELECT set_config('app.bypass_rls', 'on', true)")


def forward(apps, schema_editor):
    _bypass(schema_editor)
    Organization = apps.get_model("organizations", "Organization")
    for org in Organization.objects.all():
        fields = []
        for field in ("enabled_modules", "released_modules", "unit_hidden_modules"):
            ids = list(getattr(org, field, None) or [])
            if "music" in ids and "performances" not in ids:
                setattr(org, field, sorted({*ids, "performances"}))
                fields.append(field)
        if fields:
            org.save(update_fields=fields)


class Migration(migrations.Migration):
    dependencies = [("organizations", "0083_module_zuschnitt")]

    operations = [migrations.RunPython(forward, migrations.RunPython.noop)]
