"""Rückgängig machen: Einträge der Änderungsprotokolle nennen die Geschäftspartner jetzt
``partners.*`` statt ``billing.*`` (Modelle umgezogen in 0001). Rückweg benennt zurück."""

from django.db import migrations

MODELS = (
    "businesspartner",
    "partnercontact",
    "partnerfield",
    "partnerfieldvalue",
    "partneragreement",
    "partnerdocument",
)


def _bypass(schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute("SELECT set_config('app.bypass_rls', 'on', true)")


def _rename(apps, schema_editor, old: str, new: str):
    _bypass(schema_editor)
    ChangeRecord = apps.get_model("changes", "ChangeRecord")
    for name in MODELS:
        ChangeRecord.objects.filter(model=f"{old}.{name}").update(model=f"{new}.{name}")


def forward(apps, schema_editor):
    _rename(apps, schema_editor, "billing", "partners")


def backward(apps, schema_editor):
    _rename(apps, schema_editor, "partners", "billing")


class Migration(migrations.Migration):
    dependencies = [
        ("partners", "0001_partner_aus_billing"),
        ("billing", "0047_partner_nach_partners"),
        ("changes", "0005_anfrageschluessel_nach_core"),
    ]

    operations = [migrations.RunPython(forward, backward)]
