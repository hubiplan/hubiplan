# Spalte key (Klartext-Schlüssel des Kalender-Abos, seit 2026.11.1 leer) nur aus dem Modell
# nehmen. Die Spalte bleibt eine Fassung lang für den Rückweg (null erlaubt) und wird im
# Release danach gelöscht (docs/releases.md).
from django.db import migrations


class Migration(migrations.Migration):
    dependencies = [("events", "0019_termin_fassung")]

    operations = [
        migrations.SeparateDatabaseAndState(
            state_operations=[
                migrations.RemoveField(model_name="personalcalendar", name="key"),
            ],
            database_operations=[],
        ),
    ]
