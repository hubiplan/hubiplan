"""Frühere Rechte-Codes (vor 2026.11.0) in gespeicherten Rollen nachziehen.

Seit 2026.12 übersetzt HUBIplan frühere Codes (z. B. ``events.manage``, ``dept.*``) nicht mehr
bei jeder Prüfung. ``access/0016_bereiche`` hat alle Rollen umgeschrieben; diese Migration fängt
Reste ab (etwa aus Datenmigrationen, die erst danach liefen) und schreibt sie in die Codes der
Bereiche um, wie die Prüfung sie bisher gelesen hat. Auf aktuellen Servern ändert sie nichts.

Die Tabellen sind hier eingefroren (Stand 2026.12, ``bearbeiten`` samt ``lesen``).
Rückweg: nichts zu tun; ältere Fassungen verstehen die Codes der Bereiche.
"""

from django.db import migrations

ORG = {
    "photos.manage": ("photos.edit", "photos.view"),
    "cards.manage": ("cards.edit", "cards.view"),
    "org.edit": ("settings.edit", "settings.view"),
    "roles.manage": ("roles.edit", "roles.view"),
    "export.run": ("export.lists", "members.view"),
    "data.export": ("export.full", "settings.view"),
    "events.manage": ("events.edit", "events.view"),
    "docs.manage": ("docs.edit", "docs.view"),
    "circulars.send": ("circulars.edit", "circulars.view"),
    "website.content": ("chronicle.edit", "chronicle.view", "webcontent.edit", "webcontent.view"),
    "website.manage": ("chronicle.edit", "chronicle.view", "webcontent.edit", "webcontent.view", "website.edit", "website.view"),
    "competitions.manage": ("competitions.edit", "competitions.view", "results.edit", "results.view"),
    "competitions.results": ("competitions.view", "results.edit", "results.view"),
    "entries.submit": ("entries.edit", "entries.view"),
    "entries.manage": ("calls.edit", "calls.view"),
    "peering.manage": ("peering.edit", "peering.view"),
    "clubs.manage": ("units.edit", "units.view"),
    "platform.manage": ("platform.edit",),
}

DEPT = {
    "dept.members.view": ("members.view",),
    "dept.members.edit": ("members.edit", "members.view"),
    "dept.roles.manage": ("roles.edit", "roles.view"),
    "dept.access.manage": ("logins.edit", "logins.view"),
    "dept.export": ("export.lists", "members.view"),
    "dept.invoices.view": ("billing.view",),
    "dept.cards.manage": ("cards.edit", "cards.view"),
    "dept.events.manage": ("events.edit", "events.view"),
    "dept.docs.manage": ("docs.edit", "docs.view"),
    "dept.circulars.send": ("circulars.edit", "circulars.view"),
    "dept.entries.submit": ("entries.edit", "entries.view"),
}


def translate(codes, *, dept: bool) -> list[str]:
    table = DEPT if dept else ORG
    result: set[str] = set()
    for code in codes or []:
        result.update(table.get(code, (code,)))
    return sorted(result)


def forwards(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute("SELECT set_config('app.bypass_rls', 'on', true)")
    Role = apps.get_model("access", "Role")
    for role in Role._base_manager.iterator():
        dept = role.department_id is not None
        perms = role.permissions or []
        if any(code in (DEPT if dept else ORG) for code in perms):
            Role._base_manager.filter(pk=role.pk).update(permissions=translate(perms, dept=dept))


class Migration(migrations.Migration):
    dependencies = [
        ("access", "0020_fassung_einstellungen"),
    ]

    operations = [migrations.RunPython(forwards, migrations.RunPython.noop)]
